const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');
const UPLOAD_DIR = path.join(__dirname, '../frontend/assets/uploads');

app.use(cors());
app.use(express.json({ limit: '200mb' }));
app.use(express.static(path.join(__dirname, '../frontend')));
app.get('*', (req, res) => { res.sendFile(path.join(__dirname, '../frontend/index.html')); });

const DEFAULT_DB = {
    "settings": {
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
    },
    "categories": [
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
    ],
    "products": [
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
            "images": [
                "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"
            ],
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
            "images": [
                "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"
            ],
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
            "images": [
                "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80"
            ],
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
            "images": [
                "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80"
            ],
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
    ],
    "orders": [],
    "messages": [
        {
            "id": "msg-welcome-1",
            "senderName": "Demo Visitor",
            "senderContact": "Web Chat",
            "message": "Is Cash on Delivery available inside and outside Dhaka?",
            "time": "10:30 AM",
            "reply": "Yes! Cash on Delivery, bKash, and Nagad are available nationwide.",
            "status": "Replied"
        }
    ]
};

function readDB() {
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2));
        return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
    const current = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    return {
        settings: { ...DEFAULT_DB.settings, ...(current.settings || {}) },
        categories: Array.isArray(current.categories) ? current.categories : DEFAULT_DB.categories,
        products: Array.isArray(current.products) ? current.products : DEFAULT_DB.products,
        orders: Array.isArray(current.orders) ? current.orders : [],
        messages: Array.isArray(current.messages) ? current.messages : DEFAULT_DB.messages
    };
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Ensure database.json exists immediately on startup
readDB();

app.post('/api/upload', (req, res) => {
    try {
        const files = Array.isArray(req.body.files) ? req.body.files : [];
        if (!files.length) {
            return res.status(400).json({ error: 'No files provided' });
        }
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
        const urls = [];

        for (const f of files) {
            if (!f || !f.dataUrl) continue;
            const match = String(f.dataUrl).match(/^data:([^;]+);base64,(.+)$/);
            if (!match) continue;

            const extFromName = path.extname(f.name || '').toLowerCase().replace(/[^a-z0-9.]/g, '');
            const mimeSubtype = match[1].split('/')[1]?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
            const ext = extFromName || ('.' + (mimeSubtype === 'jpeg' ? 'jpg' : mimeSubtype));
            const baseName = (path.basename(f.name || 'photo', extFromName) || 'photo')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '')
                .slice(0, 30) || 'photo';

            const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${baseName}${ext}`;
            const fullPath = path.join(UPLOAD_DIR, fileName);
            fs.writeFileSync(fullPath, Buffer.from(match[2], 'base64'));
            urls.push(`assets/uploads/${fileName}`);
        }

        res.json({ urls });
    } catch (err) {
        console.error('Upload error:', err);
        res.status(500).json({ error: 'Failed to save uploaded photos' });
    }
});

app.get('/api/bootstrap', (req, res) => {
    res.json(readDB());
});

app.put('/api/settings', (req, res) => {
    const db = readDB();
    db.settings = { ...db.settings, ...req.body };
    writeDB(db);
    res.json({ settings: db.settings });
});

app.post('/api/categories', (req, res) => {
    const db = readDB();
    db.categories.push(req.body);
    writeDB(db);
    res.json({ categories: db.categories });
});

app.delete('/api/categories/:slug', (req, res) => {
    const db = readDB();
    db.categories = db.categories.filter(c => c.slug !== req.params.slug);
    writeDB(db);
    res.json({ categories: db.categories });
});

app.post('/api/products', (req, res) => {
    const db = readDB();
    db.products.unshift(req.body);
    writeDB(db);
    res.json({ products: db.products });
});

app.put('/api/products/:id', (req, res) => {
    const db = readDB();
    const idx = db.products.findIndex(p => p.id === req.params.id);
    if (idx > -1) {
        db.products[idx] = { ...db.products[idx], ...req.body, id: req.params.id };
        writeDB(db);
    }
    res.json({ products: db.products });
});

app.delete('/api/products/:id', (req, res) => {
    const db = readDB();
    db.products = db.products.filter(p => p.id !== req.params.id);
    writeDB(db);
    res.json({ products: db.products });
});

app.post('/api/orders', (req, res) => {
    const db = readDB();
    db.orders.unshift(req.body);
    writeDB(db);
    res.json({ order: req.body, orders: db.orders });
});

app.put('/api/orders/:orderId', (req, res) => {
    const db = readDB();
    const idx = db.orders.findIndex(o => o.orderId === req.params.orderId);
    if (idx > -1) {
        if (req.body.status) db.orders[idx].status = req.body.status;
        if (req.body.paymentVerified) db.orders[idx].paymentVerified = req.body.paymentVerified;
        writeDB(db);
    }
    res.json({ orders: db.orders });
});

app.post('/api/messages', (req, res) => {
    const db = readDB();
    db.messages.unshift(req.body);
    writeDB(db);
    res.json({ messages: db.messages });
});

app.put('/api/messages/:id/reply', (req, res) => {
    const db = readDB();
    const idx = db.messages.findIndex(m => m.id === req.params.id);
    if (idx > -1) {
        db.messages[idx].reply = req.body.reply;
        db.messages[idx].status = 'Replied';
        writeDB(db);
    }
    res.json({ messages: db.messages });
});

app.post('/api/reset', (req, res) => {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DB));
    writeDB(fresh);
    res.json(fresh);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
