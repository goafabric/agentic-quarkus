// Mapple warranty graph - 10 examples, same model as the ChatGPT concept:
// (Customer)-[:OWNS]->(Device)-[:HAS_CASE]->(WarrantyCase)-[:HAS_ISSUE]->(Issue)
//                                                         -[:HAS_DECISION]->(Decision)
//
// Optional: wipe everything first
// MATCH (n) DETACH DELETE n;

// 1 Homer - battery swelling, 3 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100234', name: 'Homer Simpson'}),
(d:Device {id: 'D001', type: 'myphone 15 Pro Max', purchaseDate: date('2026-09-01'), serialNumber: 'MAP-001'}),
(i:Issue {type: 'Battery', description: 'Battery is bulging and the screen is lifting. No drop, no liquid.'}),
(w:WarrantyCase {id: 'W001', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_EARLY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 2 Bart - skateboard impact, 5 months -> REJECTED
CREATE
(c:Customer {id: 'C-100987', name: 'Bart Simpson'}),
(d:Device {id: 'D002', type: 'mapbook Pro 14', purchaseDate: date('2026-07-01'), serialNumber: 'MAP-002'}),
(i:Issue {type: 'Impact', description: 'Laptop hit the curb. Cracked screen and bent lid.'}),
(w:WarrantyCase {id: 'W002', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'REJECTED', reason: 'INCIDENT_DAMAGE'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 3 Marge - pixel errors, 7 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100455', name: 'Marge Simpson'}),
(d:Device {id: 'D003', type: 'mapple Watch Series 9 41 mm', purchaseDate: date('2026-05-01'), serialNumber: 'MAP-003'}),
(i:Issue {type: 'Display', description: 'Green lines and pixel errors. Never dropped.'}),
(w:WarrantyCase {id: 'W003', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_IN_WARRANTY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 4 Lisa - battery, 30 months -> REJECTED
CREATE
(c:Customer {id: 'C-100612', name: 'Lisa Simpson'}),
(d:Device {id: 'D004', type: 'mapbook 13', purchaseDate: date('2024-06-01'), serialNumber: 'MAP-004'}),
(i:Issue {type: 'Battery', description: 'Battery dies after about 20 minutes. Customer asks for goodwill.'}),
(w:WarrantyCase {id: 'W004', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'REJECTED', reason: 'OUT_OF_WARRANTY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 5 Ned - charging port, exactly 6 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100321', name: 'Ned Flanders'}),
(d:Device {id: 'D005', type: 'myphone 15', purchaseDate: date('2026-06-01'), serialNumber: 'MAP-005'}),
(i:Issue {type: 'Charging', description: 'Charging port does not detect any cable. No visible damage.'}),
(w:WarrantyCase {id: 'W005', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_EARLY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 6 Apu - overheating, exactly 24 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100777', name: 'Apu Nahasapeemapetilon'}),
(d:Device {id: 'D006', type: 'mapple Watch Series 9 45 mm', purchaseDate: date('2024-12-01'), serialNumber: 'MAP-006'}),
(i:Issue {type: 'Overheating', description: 'Watch gets very hot while charging and shuts down.'}),
(w:WarrantyCase {id: 'W006', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_IN_WARRANTY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 7 Moe - watch in a beer, 14 months -> REJECTED
CREATE
(c:Customer {id: 'C-100888', name: 'Moe Szyslak'}),
(d:Device {id: 'D007', type: 'mapple Watch Ultra 2', purchaseDate: date('2025-10-01'), serialNumber: 'MAP-007'}),
(i:Issue {type: 'Liquid', description: 'Watch fell into a drink. Display flickers, crown is stuck.'}),
(w:WarrantyCase {id: 'W007', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'REJECTED', reason: 'INCIDENT_DAMAGE'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 8 Krusty - random shutdowns, 11 months, unclear cause -> REJECTED
CREATE
(c:Customer {id: 'C-100999', name: 'Krusty the Clown'}),
(d:Device {id: 'D008', type: 'mapbook Pro 16', purchaseDate: date('2026-01-01'), serialNumber: 'MAP-008'}),
(i:Issue {type: 'Shutdown', description: 'Laptop shuts down randomly. No known accident, no clear defect.'}),
(w:WarrantyCase {id: 'W008', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'REJECTED', reason: 'CAUSE_NOT_ESTABLISHED'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 9 Milhouse - display lifting, 2 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100555', name: 'Milhouse Van Houten'}),
(d:Device {id: 'D009', type: 'myphone 15 Pro', purchaseDate: date('2026-10-01'), serialNumber: 'MAP-009'}),
(i:Issue {type: 'Display', description: 'Display is lifting at the edge. Phone was never dropped.'}),
(w:WarrantyCase {id: 'W009', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_EARLY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);

// 10 Comic Book Guy - pixel lines, 22 months -> ACCEPTED
CREATE
(c:Customer {id: 'C-100444', name: 'Comic Book Guy'}),
(d:Device {id: 'D010', type: 'myphone 15 Pro', purchaseDate: date('2025-02-01'), serialNumber: 'MAP-010'}),
(i:Issue {type: 'Display', description: 'Vertical pixel lines on the screen. No impact or liquid.'}),
(w:WarrantyCase {id: 'W010', status: 'CLOSED', createdAt: date('2026-12-01')}),
(r:Decision {result: 'ACCEPTED', reason: 'PRODUCTION_DEFECT_IN_WARRANTY'})
CREATE (c)-[:OWNS]->(d), (d)-[:HAS_CASE]->(w), (w)-[:HAS_ISSUE]->(i), (w)-[:HAS_DECISION]->(r);
