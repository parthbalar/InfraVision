from .config_rules import CONCRETE_RISK, SEISMIC_RISK, floor_risk

def calculate_risk(data):
    total_score = 0
    details = {}

    # Concrete Grade
    concrete = data.get("concrete_grade", "M20").upper()
    concrete_score = CONCRETE_RISK.get(concrete, 5)
    total_score += concrete_score
    details["Concrete Risk Score"] = concrete_score

    # Seismic Zone
    zone = data.get("seismic_zone", "Zone III")
    zone_score = SEISMIC_RISK.get(zone, 6)
    total_score += zone_score
    details["Seismic Risk Score"] = zone_score

    # Floors
    floors = int(data.get("floors", 1))
    floor_score = floor_risk(floors)
    total_score += floor_score
    details["Floor Risk Score"] = floor_score

    # Risk Level
    if total_score <= 8:
        level = "LOW"
    elif total_score <= 18:
        level = "MEDIUM"
    else:
        level = "HIGH"

    return {
        "Total Risk Score": total_score,
        "Risk Level": level,
        **details
    }
