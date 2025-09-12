from sqlalchemy.orm import Session
from typing import List
from ..models.user_location import UserLocation


class UserLocationRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, user_id: int, ip: str, lat: float = None, lon: float = None) -> UserLocation:
        location = UserLocation(
            user_id=user_id,
            ip=ip,
            lat=lat,
            lon=lon
        )
        self.db.add(location)
        self.db.commit()
        self.db.refresh(location)
        return location

    def get_user_locations(self, user_id: int, limit: int = 3) -> List[UserLocation]:
        locations = (self.db.query(UserLocation)
                    .filter(UserLocation.user_id == user_id)
                    .order_by(UserLocation.created_at.desc())
                    .limit(limit)
                    .all())
        return locations

    def cleanup_old_locations(self, user_id: int, keep_count: int = 3):
        """Keep only the last N location records for a user"""
        locations = (self.db.query(UserLocation)
                    .filter(UserLocation.user_id == user_id)
                    .order_by(UserLocation.created_at.desc())
                    .offset(keep_count)
                    .all())
        
        for location in locations:
            self.db.delete(location)
        self.db.commit()
