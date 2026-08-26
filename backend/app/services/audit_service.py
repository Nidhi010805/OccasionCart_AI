from __future__ import annotations

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.audit_event import (
    AuditActorType,
    AuditEvent,
    AuditEventType,
)


def log_event(
    db: Session,
    *,
    session_id: UUID,
    event_type: AuditEventType,
    actor_type: AuditActorType = AuditActorType.SYSTEM,
    message: str | None = None,
    metadata: dict | None = None,
    commit: bool = False,
) -> AuditEvent:
    event = AuditEvent(
        session_id=session_id,
        event_type=event_type,
        actor_type=actor_type,
        message=message,
        metadata_json=metadata or {},
    )

    db.add(event)

    if commit:
        db.commit()
        db.refresh(event)
    else:
        db.flush()

    return event


def get_session_audit_events(
    db: Session,
    session_id: UUID,
) -> list[AuditEvent]:
    statement = (
        select(AuditEvent)
        .where(
            AuditEvent.session_id == session_id
        )
        .order_by(
            AuditEvent.created_at.asc()
        )
    )

    return list(
        db.scalars(statement).all()
    )