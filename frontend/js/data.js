const DEFAULT_SETTINGS = {
    "storeName": "2 Brother's",
    "storeTagline": " Accessories",
    "announcement": "Fast Delivery Across Bangladesh \u2022 bKash, Nagad & Cash on Delivery Available",
    "heroTitle": "Custom Gear & Tech Accessories Built for Performance",
    "heroSubtitle": "Mechanical keyboards, switches, gaming gear & everyday tech accessories with reliable local support.",
    "heroImage": "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=80",
    "bkashNumber": "01700000000",
    "nagadNumber": "01800000000",
    "whatsappNumber": "8801700000000",
    "address": "Ashkona, Dakshinkhan, Dhaka, Bangladesh",
    "dhakaShipping": 60,
    "outsideShipping": 120,
    "freeShippingThreshold": 5000
};

const DEFAULT_CATEGORIES = [
    {
        "name": "Keyboards",
        "slug": "keyboards"
    },
    {
        "name": "Switches",
        "slug": "switches"
    },
    {
        "name": "Mice & Audio",
        "slug": "mice-audio"
    },
    {
        "name": "Desk & Cables",
        "slug": "desk-cables"
    }
];

const DEFAULT_PRODUCTS = [
    {
        "id": "aula-f75-pro-101",
        "name": "AULA F75 Pro Wireless Mechanical Keyboard",
        "brand": "AULA",
        "category": "keyboards",
        "price": 6450,
        "oldPrice": 7200,
        "badge": "Best Seller",
        "stock": 15,
        "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
        "variants": [
            "Leobog Reaper Switch",
            "Graywood V3 Switch"
        ],
        "specs": {
            "Layout": "75% Compact (81 Keys)",
            "Connectivity": "Tri-Mode (2.4GHz, Bluetooth, Wired)",
            "Battery": "4000mAh Rechargeable",
            "Mount": "Gasket Mount + South-Facing RGB"
        },
        "description": "Smooth gasket-mounted mechanical keyboard with hot-swappable sockets, volume knob, and multi-device wireless support."
    },
    {
        "id": "keychron-k2-v2-102",
        "name": "Keychron K2 Version 2 Wireless Keyboard",
        "brand": "Keychron",
        "category": "keyboards",
        "price": 7800,
        "oldPrice": 8500,
        "badge": "Discount",
        "stock": 10,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        "variants": [
            "Gateron G Pro Red",
            "Gateron G Pro Brown"
        ],
        "specs": {
            "Layout": "75% (84 Keys)",
            "Compatibility": "macOS, Windows, iOS, Android",
            "Backlight": "White / RGB LED",
            "Battery": "4000mAh"
        },
        "description": "Versatile wireless mechanical keyboard designed for both productivity and gaming with Mac and Windows keycaps."
    },
    {
        "id": "gateron-milky-yellow-103",
        "name": "Gateron Milky Yellow Pro Switches (Pack of 70)",
        "brand": "Gateron",
        "category": "switches",
        "price": 1650,
        "oldPrice": 1900,
        "badge": "Popular",
        "stock": 30,
        "image": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
        "variants": [
            "5-Pin Factory Lubed (70 pcs)",
            "5-Pin Factory Lubed (90 pcs)"
        ],
        "specs": {
            "Switch Type": "Linear",
            "Actuation Force": "50g",
            "Stem": "POM",
            "Pins": "5-Pin PCB Mount"
        },
        "description": "Factory pre-lubed smooth linear switches known for a deep, creamy sound profile and consistent keystroke feel."
    },
    {
        "id": "attack-shark-x3-104",
        "name": "Attack Shark X3 Tri-Mode Lightweight Wireless Mouse",
        "brand": "Attack Shark",
        "category": "mice-audio",
        "price": 3150,
        "oldPrice": 3500,
        "badge": "New",
        "stock": 20,
        "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
        "variants": [
            "Black",
            "White"
        ],
        "specs": {
            "Weight": "49g Ultralight",
            "Sensor": "PAW3395 up to 26,000 DPI",
            "Connection": "2.4GHz Wireless, Bluetooth, USB-C",
            "Battery": "Up to 200 Hours"
        },
        "description": "Ultra-lightweight ergonomic wireless gaming mouse featuring a flagship PAW3395 sensor and crisp micro-switches."
    }
];

const DEFAULT_MESSAGES = [
    {
        "id": "msg-welcome-1",
        "senderName": "Demo Visitor",
        "senderContact": "Web Chat",
        "message": "Is Cash on Delivery available inside and outside Dhaka?",
        "time": "10:30 AM",
        "reply": "Yes! Cash on Delivery, bKash, and Nagad are available nationwide.",
        "status": "Replied"
    }
];
