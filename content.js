[
  {
    "id": 1,
    "priority": 1,
    "action": { "type": "block" },
    "condition": {
      "urlFilter": "*",
      "resourceTypes": ["image", "stylesheet", "font", "media"]
    }
  },
  {
    "id": 2,
    "priority": 2,
    "action": { "type": "block" },
    "condition": {
      "urlFilter": "google-analytics|facebook|doubleclick|pixel|bugsnag|fullstory|optimizely",
      "resourceTypes": ["script"]
    }
  }
]