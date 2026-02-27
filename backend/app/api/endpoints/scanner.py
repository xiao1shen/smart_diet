from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...database import get_db
from ... import models, schemas

router = APIRouter()


@router.get("/", response_model=schemas.ScannerResponse)
def get_scanner_overview(user_id: int, db: Session = Depends(get_db)):
    latest_scan = (
        db.query(models.Scan)
        .filter(models.Scan.user_id == user_id)
        .order_by(models.Scan.created_at.desc())
        .first()
    )

    recent_scans = (
        db.query(models.Scan)
        .filter(models.Scan.user_id == user_id)
        .order_by(models.Scan.created_at.desc())
        .limit(5)
        .all()
    )

    result_payload = None
    if latest_scan:
        result_payload = {
            "product_name": latest_scan.product_name,
            "score": latest_scan.score,
            "nutrition": latest_scan.nutrition,
            "personal_note": latest_scan.personal_note,
            "ingredients": latest_scan.ingredients,
            "warnings": latest_scan.warnings,
        }

    recent_payload = []
    for scan in recent_scans:
        recent_payload.append(
            {
                "name": scan.product_name,
                "score": scan.score,
                "time": scan.created_at.isoformat() if scan.created_at else None,
            }
        )

    return {"result": result_payload, "recent": recent_payload}
