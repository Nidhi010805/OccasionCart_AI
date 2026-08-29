# STEP 4 DEMONSTRATION GUIDE

## HOW A JUDGE CAN VERIFY THE IMPLEMENTATION

This guide walks through verifying that every money action is explainable, bounded, and gated - and that the audit trail is fully visible in the merchant UI.

---

## PREREQUISITE

Have backend and frontend servers running:

```bash
# Terminal 1: Backend
cd backend
python -m uvicorn app.main:app --reload

# Terminal 2: Frontend  
cd frontend
npm run dev
```

Access merchant UI at: `http://localhost:3000/merchant`

---

## DEMONSTRATION SEQUENCE

### 1. VERIFY INTENT & PLAN ARE LOGGED

**Steps:**
1. On merchant dashboard, you should see a session listing
2. Click on a session that went through the full agent workflow
3. Navigate to: `/merchant/sessions/[sessionId]`

**What to look for:**
- First event: "Shopping intent understood"
  - Shows: occasion, budget (₹...)
  - Example: "Wedding · Budget ₹10,000"
  - Actor: AI Agent
  - Timestamp: Recent

- Second event: "Look generated"  
  - Shows: product count, total, budget info
  - Example: "3 products · ₹6,499"
  - Actor: AI Agent

**This proves:** Agent's understanding and recommendations are auditable.

---

### 2. VERIFY CART MUTATIONS WITH VERSION TRACKING

**What to look for:**
- "Product added" events showing:
  - Product name/SKU in message
  - Cart version incrementing (v1, v2, v3, etc.)
  - Price included
  - Running total

- Each product addition should show version progression:
  ```
  → Product added (v1)
  → Product added (v2)  
  → Product added (v3)
  ```

**This proves:** Every cart change is tracked with versions.

---

### 3. VERIFY CROSS-SELL IS GATED & OPTIONAL

**What to look for:**
- Two separate events:

  **Event 1: "Cross-sell offered"**
  - Shows: product suggestions with reasons
  - Actor: AI Agent
  - Does NOT yet appear in cart

  **Event 2: "Cross-sell accepted"** (only if customer accepted)
  - Shows value change: "₹6,499 → ₹7,798 (+₹1,299)"
  - Shows version increment
  - Actor: Customer
  - Budget remaining shown

**This proves:** Cross-sell is genuinely optional, not forced.

---

### 4. VERIFY APPROVAL IS GATING PAYMENT

**What to look for:**
- "Cart approved" event showing:
  - Approved amount: ₹7,798
  - Approved version: v2
  - Actor: Customer

- If cart then changes:
  - "Approval invalidated" event appears immediately after
  - Shows: "Previous approval for v2 invalid"
  - New products require NEW approval

**This proves:** Approval gates the exact cart state - can't approve one thing and pay for another.

---

### 5. VERIFY CHECKOUT VALIDATION

**What to look for:**
- "Checkout validated" event (green ✓)
  - Shows approved amount
  - Timestamp just before payment

- OR "Checkout validation failed" event (red ✗)  
  - Shows violation codes
  - Shows reason (e.g., "Product out of stock")
  - Leads to recovery flow

**This proves:** Every payment attempt validates that cart still matches approval.

---

### 6. VERIFY RECOVERY IS HANDLED GRACEFULLY

**What to look for (if product became unavailable):**

**Event 1: "Recovery required"**
- Shows: number of issues (e.g., "1 issue detected")
- Shows: reasons (price changed, out of stock, etc.)

**Event 2: "Recovery candidates found"**
- Shows: number of replacements available (e.g., "3 replacements")

**Event 3: "Recovery applied"**  
- Shows: old → new product
- Shows: version change (v2 → v3)
- Shows: total change (₹7,798 → ₹7,899)
- Shows: reason (PRICE_CHANGED, PRODUCT_OUT_OF_STOCK, etc.)

**Event 4: "Approval invalidated"**
- Shows: v3 now requires new approval

**Event 5: "Cart approved" (new approval)**
- Shows: customer approved the new replacement

**Event 6: "Payment verified"**
- Shows: ₹7,899 (the new total)

**This proves:** Failures are caught, recovery is transparent, and approval is re-gated.

---

### 7. VERIFY PAYMENT SECURITY (NO SECRETS EXPOSED)

**What to look for:**
- "Razorpay order created" event
  - Shows: ₹7,899 (amount)
  - Shows: order IDs (safe to see)
  - Does NOT show: secrets, signatures, keys

- "Payment verified" event
  - Shows: ₹7,899 (amount)
  - Shows: payment confirmed
  - Does NOT show: signatures, payment gateway secrets

**How to verify no secrets:**
1. Click "View event details" on payment events
2. See expanded JSON - should contain only:
   ```json
   {
     "local_order_id": "...",
     "razorpay_order_id": "...", 
     "razorpay_payment_id": "...",
     "amount_paise": 789900,
     "currency": "INR"
   }
   ```
3. Does NOT contain: `razorpay_secret`, `signature`, `key_secret`, card details

**This proves:** Sensitive payment data is never exposed in audit trail.

---

### 8. TIMELINE FORMATTING VERIFICATION

**What to look for:**
- Money always displayed as: ₹X,XXX (properly formatted)
  - NOT: 789900 (raw paise)
  - NOT: 7899.00 (bad formatting)

- Timestamps: Consistent format
  - Shows date and time
  - In merchant's timezone

- Event descriptions are human-readable
  - NOT raw event type names
  - Examples: "Look generated" NOT "PLAN_CREATED"

- Icons/colors match event type
  - Green ✓ for successes
  - Gold ⚠ for warnings  
  - Red ✗ for failures
  - Info ℹ for actions

**This proves:** Timeline is premium, professional, judge-ready.

---

### 9. COMPLETE STORY VERIFICATION

**From top to bottom, you should read:**

```
✓ Shopping intent understood
  Wedding · Budget ₹10,000

↓ Look generated
  3 products · Cart v1 · ₹6,499

↓ Cross-sell offered
  Pearl Clutch · ₹1,299

↓ Cross-sell accepted  
  ₹6,499 → ₹7,798 · v1 → v2

↓ Cart approved
  Approved v2 · ₹7,798

↓ Checkout validated
  ₹7,798

↓ [Optional: Recovery] 
  Product unavailable
  Replacement selected
  v2 → v3

↓ Razorpay order created
  ₹7,899

↓ Payment verified
  ₹7,899
```

**Key points for judge:**
- ✓ NO fabricated events - ALL from database
- ✓ NO hardcoded timeline - dynamically rendered
- ✓ Chronological order preserved
- ✓ All business logic visible
- ✓ Cart versions show proof of gating
- ✓ Approvals properly enforced
- ✓ Failures handled with recovery

**This proves:** The audit trail demonstrates that EVERY money action is explainable, bounded, and gated.

---

## TECHNICAL VERIFICATION

### For Backend Engineer:

1. **Check audit events exist:**
   ```bash
   # SSH into database
   SELECT event_type, COUNT(*) FROM audit_events 
   GROUP BY event_type 
   ORDER BY event_type;
   
   # Should show: SESSION_CREATED, INTENT_PARSED, PLAN_CREATED, 
   # CART_CREATED, CROSS_SELL_*, APPROVAL_*, CHECKOUT_*, 
   # RECOVERY_*, RAZORPAY_*, PAYMENT_*
   ```

2. **Check no secrets in audit:**
   ```bash
   SELECT metadata_json FROM audit_events 
   WHERE event_type IN ('PAYMENT_SUCCESS', 'PAYMENT_FAILED')
   LIMIT 1;
   
   # Should NOT contain: secret, signature, key
   ```

3. **Check chronological order:**
   ```bash
   SELECT event_type, created_at FROM audit_events 
   WHERE session_id = '...'
   ORDER BY created_at;
   
   # Verify created_at is strictly increasing
   ```

### For Frontend Engineer:

1. **Check component renders:**
   - Navigate to `/merchant/sessions/[any-sessionId]`
   - Timeline should render without errors
   - No console errors in browser dev tools

2. **Check event mappings:**
   - Each event type has a label
   - Each label is human-readable
   - Colors are consistent

3. **Check money formatting:**
   - All amounts shown as ₹X,XXX
   - No raw paise values
   - Proper decimal handling

---

## EDGE CASES TO TEST (OPTIONAL ADVANCED VERIFICATION)

1. **Empty timeline:** Session with no completed actions
   - Should show: "No audit events have been recorded"

2. **Unknown event type:** New event type added but timeline not updated
   - Should render gracefully with generic fallback

3. **Very long timeline:** Session with 50+ events
   - Should maintain performance
   - Should remain readable

4. **Mobile view:** Open on phone (375px width)
   - Should stack vertically
   - Should remain readable
   - Should not have horizontal scroll

---

## QUICK CHECKLIST FOR JUDGE

After viewing the audit trail, verify:

- [ ] ✓ Session creation visible
- [ ] ✓ Intent parsing visible (NEW for Step 4)
- [ ] ✓ Look planning visible (NEW for Step 4)
- [ ] ✓ Cart creation visible
- [ ] ✓ Product additions tracked with versions
- [ ] ✓ Cross-sell offered and accepted distinguished
- [ ] ✓ Approval event shows amount and version
- [ ] ✓ Approval invalidation visible if cart changed
- [ ] ✓ Checkout validation visible
- [ ] ✓ Recovery events show old → new products if applicable
- [ ] ✓ Razorpay order creation visible
- [ ] ✓ Payment verification visible
- [ ] ✓ All money values formatted as ₹X,XXX
- [ ] ✓ All events chronologically ordered
- [ ] ✓ All events in one session (no cross-session leakage)
- [ ] ✓ No payment secrets/signatures visible
- [ ] ✓ No hardcoded example events

**If all checkboxes pass: STEP 4 IS SUCCESSFULLY DEMONSTRATED ✓**

---

## TROUBLESHOOTING

| Issue | Solution |
|-------|----------|
| Timeline not loading | Check browser console for errors; verify backend API is running |
| Events out of order | Check database timezone settings; verify server uses UTC |
| Money formatted wrong | Check frontend constants for INR formatting |
| Event type unknown | This is OK - should render generic fallback |
| No payment events | Session may not have completed checkout; create a new one |
| Session ID not found | Verify sessionId from URL matches database |

---

## ACCEPTANCE CRITERIA MET

**Track Requirement:** "Every money action explainable, bounded and gated. Show the audit trail and one failure handled gracefully."

✓ **Explainable** - Each action shows what happened, why, by whom, with metadata
✓ **Bounded** - Budget limits visible in events; violations blocked and logged
✓ **Gated** - Approval gates exact cart version; invalidation on changes shown
✓ **Audit Trail** - Real-time, chronological, premium merchant UI
✓ **Graceful Failure** - Recovery visible with replacement options and re-approval

**STEP 4 COMPLETE AND READY FOR JUDGING** ✓
