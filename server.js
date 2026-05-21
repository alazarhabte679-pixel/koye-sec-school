const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'super_secret_school_key_123';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = new sqlite3.Database('./school.db', (err) => {
  if (err) console.error('❌ Database connection failed:', err.message);
  else console.log('📦 Linked cleanly to SQLite school database.');
});

// User Array Seed Configurations
const fullClassmates = [
  { name: "Abdulkerrim Kumel Ale", email: "abdulkerrim.kumel.ale@shaggar.edu.et", pass: "bKki" },
  { name: "Abinet Admasu Goa", email: "abinet.admasu.goa@shaggar.edu.et", pass: "ptlz" },
  { name: "Alazar Ayalkibet Worku", email: "alazar.ayalkibet.worku@shaggar.edu.et", pass: "YnHk" },
  { name: "Alazar Habte Balcha", email: "alazar.habte.balcha@shaggar.edu.et", pass: "FkeJ" },
  { name: "Arsema Nebiyu Hasen", email: "arsema.nebiyu.hasen@shaggar.edu.et", pass: "guqm" },
  { name: "Bereket Solomon Mayeze", email: "bereket.solomon.mayeze@shaggar.edu.et", pass: "tCQZ" },
  { name: "Bereket Tilahun Besufikad", email: "bereket.tilahun.besufikad@shaggar.edu.et", pass: "UuKv" },
  { name: "Betelhem Fetene Tesfaye", email: "betelhem.fetene.tesfaye@shaggar.edu.et", pass: "Nvdo" },
  { name: "Betsegaw Desta Ayele", email: "betsegaw.desta.ayele@shaggar.edu.et", pass: "Zolo" },
  { name: "Birtukan Bayelign Zewude", email: "birtukan.bayelign.zewude@shaggar.edu.et", pass: "psyf" },
  { name: "Biruk Gize Kasa", email: "biruk.gize.kasa@shaggar.edu.et", pass: "lHDq" },
  { name: "Buom Teut Guok", email: "buom.teut.guok@shaggar.edu.et", pass: "LiMJ" },
  { name: "Edilawit Zewude Fershaga", email: "edilawit.zewude.fershaga@shaggar.edu.et", pass: "QPMS" },
  { name: "Efrata Wendimu Gebreigzihabiher", email: "efrata.wendimu.gebreigzihabiher@shaggar.edu.et", pass: "WzNY" },
  { name: "Ekrem Nasir Mohammed", email: "ekrem.nasir.mohammed@shaggar.edu.et", pass: "lWMu" },
  { name: "Ekrem Abdela Nuru", email: "ekrem.abdela.nuru@shaggar.edu.et", pass: "yZfN" },
  { name: "Elsa Abebaw Demise", email: "elsa.abebaw.demise@shaggar.edu.et", pass: "kDmk" },
  { name: "Esrael Zerihun Yeka", email: "esrael.zerihun.yeka@shaggar.edu.et", pass: "TrfP" },
  { name: "Fanuel Tesfu Siyum", email: "fanuel.tesfu.siyum@shaggar.edu.et", pass: "lugl" },
  { name: "Feven Kefete Yebelits", email: "feven.kefete.yebelits@shaggar.edu.et", pass: "cwoT" },
  { name: "Firaol Demelash gemechu", email: "firaol.demelash.gemechu@shaggar.edu.et", pass: "lEvX" },
  { name: "Firdos Ali Koru", email: "firdos.all.koru@shaggar.edu.et", pass: "phBl" },
  { name: "Gersam Tito Teshome", email: "gersam.tito.teshome@shaggar.edu.et", pass: "ostR" },
  { name: "Getnet Belay Abi", email: "getnet.belay.abi@shaggar.edu.et", pass: "yaej" },
  { name: "Hamila Jemal Endris", email: "hamila.jemal.endris@shaggar.edu.et", pass: "QkKA" },
  { name: "Hana Asfaw Tsige", email: "hana.asfaw.tsige@shaggar.edu.et", pass: "qDNv" },
  { name: "Hayat Yesuf Seid", email: "hayat.yesuf.seid@shaggar.edu.et", pass: "BsgI" },
  { name: "Kaleb Gurum Kelemewerk", email: "kaleb.gurum.kelemewerk@shaggar.edu.et", pass: "rqSp" },
  { name: "Kaleb Amanuel Yadeta", email: "kaleb.amanuel.yadeta@shaggar.edu.et", pass: "JSRH" },
  { name: "Kalid Ebrahim Ahmed", email: "kalid.ebrahim.ahmed@shaggar.edu.et", pass: "atoq" },
  { name: "Kalkidan Yibeltal Tilahun", email: "kalkidan.yibeltal.tilahun@shaggar.edu.et", pass: "uBUO" },
  { name: "Lidia Abebawu Asrat", email: "lidia.abebawu.asrat@shaggar.edu.et", pass: "waya" },
  { name: "Mahilet Beyene Belachew", email: "mahilet.beyene.belachew@shaggar.edu.et", pass: "kIgl" },
  { name: "Mahlet Solomon Kalayu", email: "mahlet.solomon.kalayu@shaggar.edu.et", pass: "UFwU" },
  { name: "Mariye cheklu Mamo", email: "mariye.cheklu.mamo@shaggar.edu.et", pass: "eYka" },
  { name: "Marta Alemu Derese", email: "marta.alemu.derese@shaggar.edu.et", pass: "RAEP" },
  { name: "Medanit Abebe Lema", email: "medanit.abebe.lema@shaggar.edu.et", pass: "aLPG" },
  { name: "Mekdelawit Belay Aklilu", email: "mekdelawit.belay.aklilu@shaggar.edu.et", pass: "Wbuy" },
  { name: "Meron Dualem Asale", email: "meron.andualem.asale@shaggar.edu.et", pass: "ofnz" },
  { name: "Meseret Abayneh Bekele", email: "meseret.abayneh.bekele@shaggar.edu.et", pass: "FKge" },
  { name: "Mihiret Endale Taye", email: "mihiret.endale.taye@shaggar.edu.et", pass: "lDPZ" },
  { name: "Mikael Fikadu Gebreigzihabiher", email: "mikael.fikadu.gebreigzihabiher@shaggar.edu.et", pass: "YzpD" },
  { name: "Mikias Fikadu Bekele", email: "mikias.fikadu.bekele@shaggar.edu.et", pass: "YToX" },
  { name: "Muhaned Nasir A/Kadir", email: "muhaned.nasir.a/kadir@shaggar.edu.et", pass: "rpZv" },
  { name: "Nahom Digafe Tesfaye", email: "nahom.digafe.tesfaye@shaggar.edu.et", pass: "TCxz" },
  { name: "Natan Lemlem Hailu", email: "natan.lemlem.hailu@shaggar.edu.et", pass: "EVxF" },
  { name: "Samirawit Koricho Regasa", email: "samirawit.koricho.regasa@shaggar.edu.et", pass: "NDmU" },
  { name: "Samuel Tsegaye Weldegeorgis", email: "samuel.tsegaye.weldegeorgis@shaggar.edu.et", pass: "Ezcf" },
  { name: "Siyam Temam Jemal", email: "siyam.temam.jemal@shaggar.edu.et", pass: "CKzV" },
  { name: "Temesgen Beyene Belachew", email: "temesgen.beyene.belachew@shaggar.edu.et", pass: "QXKe" },
  { name: "Tesfanesh Desta Milasew", email: "tesfanesh.desta.milasew@shaggar.edu.et", pass: "nmwc" },
  { name: "Tigist Getinet Engida", email: "tigist.getinet.engida@shaggar.edu.et", pass: "yWRB" },
  { name: "Tinsaye Aytenfisu Tsega", email: "tinsaye.aytenfisu.tsega@shaggar.edu.et", pass: "ZaOu" },
  { name: "Tsinat Esayas Adera", email: "tsinat.esayas.adera@shaggar.edu.et", pass: "tTqA" },
  { name: "Wubalem Dejene Defa", email: "wubalem.dejene.defa@shaggar.edu.et", pass: "Ngrj" },
  { name: "Yeabsira Gebisa Tolosa", email: "yeabsira.gebisa.tolosa@shaggar.edu.et", pass: "qFqy" },
  { name: "Yeabsira H/Mariam Worku", email: "yeabsira.h/mariam.worku@shaggar.edu.et", pass: "OqCJ" }
];

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, studentId TEXT UNIQUE, name TEXT, email TEXT UNIQUE, password TEXT, role TEXT, grade TEXT, gpa TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS resources (id INTEGER PRIMARY KEY AUTOINCREMENT, subject TEXT, type TEXT, title TEXT, content TEXT)`);

  db.get(`SELECT COUNT(*) as count FROM students`, (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT OR REPLACE INTO students (studentId, name, email, password, role, grade, gpa) VALUES (?, ?, ?, ?, ?, ?, ?)`);
      stmt.run("ADMIN-KOYE-001", "Alazar (Admin Portal)", "admin@shaggar.edu.et", "admin123", "admin", "Faculty Staff", "4.00");
      fullClassmates.forEach((student, index) => {
        const studentId = `HA-10-SEC-I-${String(index + 1).padStart(3, '0')}`;
        stmt.run(studentId, student.name, student.email.toLowerCase().trim(), student.pass, "student", "Grade 10 (Sec I)", "3.50");
      });
      stmt.finalize();
      console.log("✅ Main school accounts verified!");
    }
  });
});

// Identity Login API Routing Endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM students WHERE email = ?`, [email.toLowerCase().trim()], (err, user) => {
    if (err || !user || password !== user.password) {
      return res.status(401).json({ message: "Invalid identity credentials." });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '4h' });
    const { password: _, ...safeUser } = user;
    res.json({ token, user: safeUser });
  });
});

app.get('/api/profile', (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: "Denied." });
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    db.get(`SELECT * FROM students WHERE id = ?`, [verified.id], (err, user) => {
      if (err || !user) return res.status(404).json({ message: "Not found." });
      const { password: _, ...safeUser } = user;
      res.json({ user: safeUser });
    });
  } catch { res.status(403).json({ message: "Expired." }); }
});

// Resource Addition Routing Interface
app.post('/api/resources', (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    if (verified.role !== 'admin') return res.status(403).json({ message: "Unauthorized access." });
    
    const { subject, type, title, content } = req.body;
    db.run(`INSERT INTO resources (subject, type, title, content) VALUES (?, ?, ?, ?)`, [subject, type, title, content], function(err) {
      if (err) return res.status(500).json({ message: "Database failure." });
      res.json({ id: this.lastID, subject, type, title, content });
    });
  } catch { res.status(401).json({ message: "Invalid Token." }); }
});

// ✅ ADDED: Permanent Deletion API Endpoint Routing
app.delete('/api/resources/:id', (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    if (verified.role !== 'admin') return res.status(403).json({ message: "Access Denied." });

    const resourceId = req.params.id;
    db.run(`DELETE FROM resources WHERE id = ?`, [resourceId], function(err) {
      if (err) return res.status(500).json({ message: "Failed deletion query request execution." });
      res.json({ message: "Success", deletedId: resourceId });
    });
  } catch { res.status(401).json({ message: "Session Invalidated." }); }
});

app.get('/api/resources', (req, res) => {
  db.all(`SELECT * FROM resources`, [], (err, rows) => {
    if (err) return res.status(500).json({ message: "Failed reading data row lines." });
    res.json(rows);
  });
});

app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`🚀 SERVING LIVE PORTAL ON PORT: ${PORT}`));