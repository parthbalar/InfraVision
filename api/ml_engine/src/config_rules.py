# Concrete Grades Risk Score
CONCRETE_RISK = {
    "M10": 10,
    "M15": 8,
    "M20": 5,
    "M25": 3,
    "M30": 1,
    "M35": 0
}

# Seismic Zones Risk Score
SEISMIC_RISK = {
    "Zone I": 1,
    "Zone II": 3,
    "Zone III": 6,
    "Zone IV": 8,
    "Zone V": 10
}

# Building Floors Risk Score
def floor_risk(floors):
    if floors <= 2:
        return 1
    elif floors <= 5:
        return 5
    elif floors <= 10:
        return 8
    else:
        return 10
