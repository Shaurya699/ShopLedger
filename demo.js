(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // store.js
  var require_store = __commonJS({
    "store.js"(exports) {
      var seed = {
        "nextOrderId": 1009,
        "nextSettlementId": 502,
        "products": [
          {
            "id": 1,
            "sku": "GRN-001",
            "name": "Indrayani Basmati Rice 5kg",
            "category": "Staples & Grains",
            "unit": "bag",
            "hsn": "1006",
            "price": 640,
            "stock": 18,
            "reserved": 2,
            "reorderLevel": 10
          },
          {
            "id": 2,
            "sku": "GRN-002",
            "name": "Unpolished Toor Dal 1kg",
            "category": "Staples & Grains",
            "unit": "pkt",
            "hsn": "0713",
            "price": 165,
            "stock": 28,
            "reserved": 0,
            "reorderLevel": 15
          },
          {
            "id": 3,
            "sku": "GRN-003",
            "name": "Kolhapuri Thick Poha 500g",
            "category": "Staples & Grains",
            "unit": "pkt",
            "hsn": "1104",
            "price": 48,
            "stock": 35,
            "reserved": 0,
            "reorderLevel": 20
          },
          {
            "id": 4,
            "sku": "OIL-001",
            "name": "Cold-Pressed Sunflower Oil 1L",
            "category": "Oils & Spices",
            "unit": "btl",
            "hsn": "1512",
            "price": 190,
            "stock": 22,
            "reserved": 4,
            "reorderLevel": 12
          },
          {
            "id": 5,
            "sku": "OIL-002",
            "name": "Cold-Pressed Groundnut Oil 5L",
            "category": "Oils & Spices",
            "unit": "jar",
            "hsn": "1508",
            "price": 1120,
            "stock": 9,
            "reserved": 1,
            "reorderLevel": 8
          },
          {
            "id": 6,
            "sku": "DRY-001",
            "name": "A2 Gir Cow Ghee 500ml",
            "category": "Dairy & Ghee",
            "unit": "jar",
            "hsn": "0405",
            "price": 450,
            "stock": 1,
            "reserved": 0,
            "reorderLevel": 5
          },
          {
            "id": 7,
            "sku": "DRY-002",
            "name": "Pasteurized Table Butter 500g",
            "category": "Dairy & Ghee",
            "unit": "box",
            "hsn": "0405",
            "price": 260,
            "stock": 24,
            "reserved": 0,
            "reorderLevel": 10
          },
          {
            "id": 8,
            "sku": "BEV-001",
            "name": "Assam CTC Masala Chai 250g",
            "category": "Beverages & Packaged",
            "unit": "pkt",
            "hsn": "0902",
            "price": 140,
            "stock": 42,
            "reserved": 0,
            "reorderLevel": 15
          },
          {
            "id": 9,
            "sku": "BEV-002",
            "name": "Filter Coffee Decoction Blend 500g",
            "category": "Beverages & Packaged",
            "unit": "pkt",
            "hsn": "0901",
            "price": 310,
            "stock": 15,
            "reserved": 0,
            "reorderLevel": 8
          },
          {
            "id": 10,
            "sku": "GRN-004",
            "name": "Organic Kolhapuri Jaggery 1kg",
            "category": "Staples & Grains",
            "unit": "block",
            "hsn": "1701",
            "price": 85,
            "stock": 0,
            "reserved": 0,
            "reorderLevel": 15
          },
          {
            "id": 11,
            "sku": "SPC-001",
            "name": "Byadgi Kashmiri Chilli Powder 500g",
            "category": "Oils & Spices",
            "unit": "pkt",
            "hsn": "0904",
            "price": 220,
            "stock": 4,
            "reserved": 3,
            "reorderLevel": 10
          },
          {
            "id": 12,
            "sku": "BEV-003",
            "name": "Kokum Sherbet Concentrate 750ml",
            "category": "Beverages & Packaged",
            "unit": "btl",
            "hsn": "2106",
            "price": 180,
            "stock": 14,
            "reserved": 0,
            "reorderLevel": 6
          }
        ],
        "customers": [
          {
            "id": 1,
            "name": "Demo Alpha",
            "type": "Retail",
            "phone": "",
            "gstin": "",
            "creditLimit": 1e4,
            "openingBalance": 0,
            "totalBilled": 2295.3,
            "totalSettled": 350,
            "balance": 1945.3
          },
          {
            "id": 2,
            "name": "Demo Bravo",
            "type": "Retail",
            "phone": "",
            "gstin": "",
            "creditLimit": 1e4,
            "openingBalance": 0,
            "totalBilled": 0,
            "totalSettled": 0,
            "balance": 0
          },
          {
            "id": 3,
            "name": "Demo Charlie",
            "type": "Retail",
            "phone": "",
            "gstin": "",
            "creditLimit": 1e4,
            "openingBalance": 0,
            "totalBilled": 1102.5,
            "totalSettled": 0,
            "balance": 1102.5
          },
          {
            "id": 4,
            "name": "Demo Delta",
            "type": "Wholesale",
            "phone": "",
            "gstin": "",
            "creditLimit": 1e4,
            "openingBalance": 0,
            "totalBilled": 1635.2,
            "totalSettled": 0,
            "balance": 1635.2
          },
          {
            "id": 5,
            "name": "Demo Echo",
            "type": "Wholesale",
            "phone": "",
            "gstin": "",
            "creditLimit": 1e4,
            "openingBalance": 0,
            "totalBilled": 726.84,
            "totalSettled": 0,
            "balance": 726.84
          }
        ],
        "orders": [
          {
            "id": 1001,
            "date": "20/12/2024",
            "customer": "Demo Bravo",
            "customerId": 2,
            "paymentMode": "cash",
            "status": "completed",
            "items": [
              {
                "id": 9,
                "qty": 1,
                "sku": "BEV-002",
                "name": "Filter Coffee Decoction Blend 500g",
                "hsn": "0901",
                "price": 310
              },
              {
                "id": 3,
                "qty": 2,
                "sku": "GRN-003",
                "name": "Kolhapuri Thick Poha 500g",
                "hsn": "1104",
                "price": 48
              }
            ],
            "coupon": "",
            "subtotal": 406,
            "discount": 0,
            "tax": 60.6,
            "total": 466.6
          },
          {
            "id": 1002,
            "date": "03/01/2025",
            "customer": "Demo Charlie",
            "customerId": 3,
            "paymentMode": "upi",
            "status": "completed",
            "items": [
              {
                "id": 1,
                "qty": 1,
                "sku": "GRN-001",
                "name": "Indrayani Basmati Rice 5kg",
                "hsn": "1006",
                "price": 640
              },
              {
                "id": 8,
                "qty": 2,
                "sku": "BEV-001",
                "name": "Assam CTC Masala Chai 250g",
                "hsn": "0902",
                "price": 140
              }
            ],
            "coupon": "SAVE10",
            "subtotal": 920,
            "discount": 92,
            "tax": 74.16,
            "total": 902.16
          },
          {
            "id": 1003,
            "date": "09/01/2025",
            "customer": "Demo Echo",
            "customerId": 5,
            "paymentMode": "khata",
            "status": "completed",
            "items": [
              {
                "id": 7,
                "qty": 2,
                "sku": "DRY-002",
                "name": "Pasteurized Table Butter 500g",
                "hsn": "0405",
                "price": 260
              },
              {
                "id": 4,
                "qty": 1,
                "sku": "OIL-001",
                "name": "Cold-Pressed Sunflower Oil 1L",
                "hsn": "1512",
                "price": 190
              }
            ],
            "coupon": "FLAT50",
            "subtotal": 710,
            "discount": 50,
            "tax": 66.84,
            "total": 726.84
          },
          {
            "id": 1004,
            "date": "22/01/2025",
            "customer": "Demo Alpha",
            "customerId": 1,
            "paymentMode": "khata",
            "status": "completed",
            "items": [
              {
                "id": 5,
                "qty": 2,
                "sku": "OIL-002",
                "name": "Cold-Pressed Groundnut Oil 5L",
                "hsn": "1508",
                "price": 1120
              },
              {
                "id": 3,
                "qty": 2,
                "sku": "GRN-003",
                "name": "Kolhapuri Thick Poha 500g",
                "hsn": "1104",
                "price": 48
              }
            ],
            "coupon": "SAVE10",
            "subtotal": 2336,
            "discount": 150,
            "tax": 109.3,
            "total": 2295.3
          },
          {
            "id": 1005,
            "date": "07/02/2025",
            "customer": "Demo Bravo",
            "customerId": 2,
            "paymentMode": "upi",
            "status": "completed",
            "items": [
              {
                "id": 8,
                "qty": 2,
                "sku": "BEV-001",
                "name": "Assam CTC Masala Chai 250g",
                "hsn": "0902",
                "price": 140
              },
              {
                "id": 12,
                "qty": 1,
                "sku": "BEV-003",
                "name": "Kokum Sherbet Concentrate 750ml",
                "hsn": "2106",
                "price": 180
              }
            ],
            "coupon": "WELCOME",
            "subtotal": 460,
            "discount": 23,
            "tax": 78.66,
            "total": 515.66
          },
          {
            "id": 1006,
            "date": "12/02/2025",
            "customer": "Demo Delta",
            "customerId": 4,
            "paymentMode": "khata",
            "status": "completed",
            "items": [
              {
                "id": 1,
                "qty": 2,
                "sku": "GRN-001",
                "name": "Indrayani Basmati Rice 5kg",
                "hsn": "1006",
                "price": 640
              },
              {
                "id": 7,
                "qty": 1,
                "sku": "DRY-002",
                "name": "Pasteurized Table Butter 500g",
                "hsn": "0405",
                "price": 260
              }
            ],
            "coupon": "",
            "subtotal": 1540,
            "discount": 0,
            "tax": 95.2,
            "total": 1635.2
          },
          {
            "id": 1007,
            "date": "03/03/2025",
            "customer": "Demo Charlie",
            "customerId": 3,
            "paymentMode": "khata",
            "status": "pending",
            "items": [
              {
                "id": 6,
                "qty": 1,
                "sku": "DRY-001",
                "name": "A2 Gir Cow Ghee 500ml",
                "hsn": "0405",
                "price": 450
              },
              {
                "id": 4,
                "qty": 3,
                "sku": "OIL-001",
                "name": "Cold-Pressed Sunflower Oil 1L",
                "hsn": "1512",
                "price": 190
              }
            ],
            "coupon": "",
            "subtotal": 1020,
            "discount": 0,
            "tax": 82.5,
            "total": 1102.5
          },
          {
            "id": 1008,
            "date": "17/03/2025",
            "customer": "Demo Echo",
            "customerId": 5,
            "paymentMode": "cash",
            "status": "completed",
            "items": [
              {
                "id": 9,
                "qty": 2,
                "sku": "BEV-002",
                "name": "Filter Coffee Decoction Blend 500g",
                "hsn": "0901",
                "price": 310
              },
              {
                "id": 2,
                "qty": 1,
                "sku": "GRN-002",
                "name": "Unpolished Toor Dal 1kg",
                "hsn": "0713",
                "price": 165
              }
            ],
            "coupon": "",
            "subtotal": 785,
            "discount": 0,
            "tax": 119.85,
            "total": 904.85
          }
        ],
        "settlements": [
          {
            "id": 501,
            "customerId": 1,
            "customerName": "Demo Alpha",
            "date": "11/03/2025",
            "amount": 350,
            "mode": "cash",
            "note": "Sample payment"
          }
        ],
        "auditLog": []
      };
      var key = "ShopLedger.demo.v1";
      var memory;
      exports.read = () => {
        try {
          return JSON.parse(localStorage.getItem(key)) || structuredClone(seed);
        } catch {
          return structuredClone(memory || seed);
        }
      };
      exports.write = (db) => {
        memory = db;
        try {
          localStorage.setItem(key, JSON.stringify(db));
        } catch {
        }
      };
      exports.reset = () => {
        try {
          localStorage.removeItem(key);
        } catch {
        }
        location.reload();
      };
      exports.appendAudit = function(db, action, details) {
        if (!db.auditLog) db.auditLog = [];
        db.auditLog.unshift({
          ts: (/* @__PURE__ */ new Date()).toISOString(),
          action,
          details: details || ""
        });
        if (db.auditLog.length > 100) {
          db.auditLog = db.auditLog.slice(0, 100);
        }
      };
    }
  });

  // config.js
  var require_config = __commonJS({
    "config.js"(exports, module) {
      module.exports = {
        port: 3e3,
        // used by /api/admin/export and /api/admin/reset
        adminKey: null,
        shop: {
          name: "ShopLedger Demo Store",
          tagline: "Est. 1998 \u2022 FMCG, Staples & Bulk Provisions",
          address: "Demo Market, Maharashtra",
          phone: "N/A",
          gstin: "DEMO",
          stateCode: "27 (Maharashtra)"
        },
        tax: {
          // Fallback rate used before HSN slab migration (Jul 2021)
          defaultRate: 0.18,
          // HSN prefix to GST percentage mapping
          hsnSlabs: {
            "1006": 5,
            // Rice & grains
            "0713": 5,
            // Pulses & dal
            "1104": 5,
            // Poha & flattened grains
            "1512": 5,
            // Edible sunflower oil
            "1508": 5,
            // Groundnut oil
            "1701": 5,
            // Cane jaggery
            "0405": 12,
            // Ghee & table butter
            "0904": 12,
            // Spices & chilli powder
            "0902": 18,
            // Packaged tea
            "0901": 18,
            // Coffee blends
            "2106": 18
            // Syrups & concentrates
          }
        },
        inventory: {
          defaultReorderLevel: 10,
          allowBackorder: false
        },
        // Note: Vikram moved extended coupon validation rules to lib/coupons.js
        // Kept here for backward compatibility with older scripts
        coupons: {
          SAVE10: {
            type: "percent",
            value: 10,
            minOrder: 500,
            maxDiscount: 150,
            active: true,
            description: "10% off on orders above \u20B9500 (max \u20B9150)"
          },
          FLAT50: {
            type: "flat",
            value: 50,
            minOrder: 300,
            maxDiscount: 50,
            active: true,
            description: "Flat \u20B950 off on orders above \u20B9300"
          },
          WELCOME: {
            type: "percent",
            value: 5,
            minOrder: 0,
            maxDiscount: 100,
            active: true,
            description: "5% welcome discount (up to \u20B9100)"
          },
          WHOLESALE15: {
            type: "percent",
            value: 15,
            minOrder: 2e3,
            maxDiscount: 400,
            active: true,
            description: "15% off bulk orders above \u20B92,000 (max \u20B9400)"
          },
          DIWALI20: {
            type: "percent",
            value: 20,
            minOrder: 1e3,
            maxDiscount: 250,
            active: false,
            description: "Expired festive promo"
          }
        }
      };
    }
  });

  // ../ShopLedger-GitHub/lib/tax.js
  var require_tax = __commonJS({
    "../ShopLedger-GitHub/lib/tax.js"(exports) {
      var config = require_config();
      function round2(n) {
        return Math.round((Number(n) + 1e-9) * 100) / 100;
      }
      exports.round2 = round2;
      exports.getRateForItem = function(item) {
        if (!item) return config.tax.defaultRate;
        if (typeof item.gstRate === "number" && !isNaN(item.gstRate)) {
          return item.gstRate > 1 ? item.gstRate / 100 : item.gstRate;
        }
        if (item.hsn && config.tax.hsnSlabs && config.tax.hsnSlabs[item.hsn] != null) {
          return config.tax.hsnSlabs[item.hsn] / 100;
        }
        return config.tax.defaultRate;
      };
      exports.getSlabPercent = function(item) {
        return Math.round(exports.getRateForItem(item) * 100);
      };
      exports.splitCgstSgst = function(taxAmount) {
        var half = round2(taxAmount / 2);
        var remainder = round2(taxAmount - half);
        return {
          cgst: half,
          sgst: remainder
        };
      };
    }
  });

  // ../ShopLedger-GitHub/lib/coupons.js
  var require_coupons = __commonJS({
    "../ShopLedger-GitHub/lib/coupons.js"(exports) {
      var config = require_config();
      function round2(n) {
        return Math.round((Number(n) + 1e-9) * 100) / 100;
      }
      exports.normalizeCode = function(code) {
        if (!code) return "";
        return String(code).trim().toUpperCase();
      };
      exports.getCoupon = function(code) {
        var clean = exports.normalizeCode(code);
        if (!clean) return null;
        var c = config.coupons[clean];
        if (!c || c.active === false) return null;
        return {
          code: clean,
          type: c.type,
          value: c.value,
          minOrder: c.minOrder || 0,
          maxDiscount: c.maxDiscount || null,
          description: c.description || ""
        };
      };
      exports.validate = function(code, subtotal) {
        var clean = exports.normalizeCode(code);
        if (!clean) return { valid: true, code: "", discount: 0 };
        var c = config.coupons[clean];
        if (!c) {
          return { valid: false, error: "Invalid coupon code: " + clean };
        }
        if (c.active === false) {
          return { valid: false, error: "Coupon " + clean + " has expired" };
        }
        if (c.minOrder && subtotal < c.minOrder) {
          return {
            valid: false,
            error: "Coupon " + clean + " requires a minimum order subtotal of \u20B9" + c.minOrder
          };
        }
        var disc = exports.calculateDiscount(subtotal, clean);
        return {
          valid: true,
          code: clean,
          discount: disc,
          coupon: c
        };
      };
      exports.calculateDiscount = function(subtotal, code) {
        var c = exports.getCoupon(code);
        if (!c || subtotal <= 0) return 0;
        if (c.minOrder && subtotal < c.minOrder) return 0;
        var disc = 0;
        if (c.type === "percent") {
          disc = subtotal * c.value / 100;
          if (c.maxDiscount && disc > c.maxDiscount) {
            disc = c.maxDiscount;
          }
        } else if (c.type === "flat") {
          disc = Math.min(c.value, subtotal);
        }
        return round2(Math.min(disc, subtotal));
      };
      exports.listActive = function() {
        var result = [];
        var keys = Object.keys(config.coupons || {});
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i];
          var c = config.coupons[k];
          if (c && c.active !== false) {
            result.push({
              code: k,
              type: c.type,
              value: c.value,
              minOrder: c.minOrder || 0,
              maxDiscount: c.maxDiscount || null,
              description: c.description || ""
            });
          }
        }
        return result;
      };
    }
  });

  // ../ShopLedger-GitHub/lib/pricing.js
  var require_pricing = __commonJS({
    "../ShopLedger-GitHub/lib/pricing.js"(exports) {
      var tax = require_tax();
      var coupons = require_coupons();
      function round2(n) {
        return Math.round((Number(n) + 1e-9) * 100) / 100;
      }
      exports.round2 = round2;
      exports.subtotal = function(items) {
        var s = 0;
        for (var i = 0; i < items.length; i++) {
          s += Number(items[i].price) * Number(items[i].qty);
        }
        return round2(s);
      };
      exports.discount = function(subtotal, code) {
        return coupons.calculateDiscount(subtotal, code);
      };
      exports.computeTotals = function(items, code) {
        var sub = exports.subtotal(items);
        var disc = exports.discount(sub, code);
        var discountRatio = sub > 0 ? disc / sub : 0;
        var totalTax = 0;
        var lineBreakdowns = [];
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          var lineGross = round2(Number(it.price) * Number(it.qty));
          var lineDiscount = round2(lineGross * discountRatio);
          var lineTaxable = round2(lineGross - lineDiscount);
          var rate = tax.getRateForItem(it);
          var lineTax = round2(lineTaxable * rate);
          totalTax = round2(totalTax + lineTax);
          lineBreakdowns.push({
            id: it.id,
            name: it.name,
            hsn: it.hsn || "",
            gstPercent: Math.round(rate * 100),
            gross: lineGross,
            discount: lineDiscount,
            taxable: lineTaxable,
            tax: lineTax,
            net: round2(lineTaxable + lineTax)
          });
        }
        var taxable = round2(sub - disc);
        var split = tax.splitCgstSgst(totalTax);
        return {
          subtotal: round2(sub),
          discount: round2(disc),
          taxable,
          tax: round2(totalTax),
          cgst: split.cgst,
          sgst: split.sgst,
          total: round2(taxable + totalTax),
          lines: lineBreakdowns
        };
      };
    }
  });

  // ../ShopLedger-GitHub/lib/invoice.js
  var require_invoice = __commonJS({
    "../ShopLedger-GitHub/lib/invoice.js"(exports) {
      var config = require_config();
      var pricing = require_pricing();
      var round2 = pricing.round2;
      function esc(s) {
        return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      }
      function invoiceTotals(order) {
        var items = order.items || [];
        var totals = pricing.computeTotals(items, order.coupon);
        if (order.discount == null || Number(order.discount) === totals.discount) return totals;
        var discount = round2(order.discount);
        var ratio = totals.subtotal > 0 ? discount / totals.subtotal : 0;
        var taxableItems = items.map(function(item, index) {
          var gross = totals.lines[index].gross;
          var taxable = round2(gross - round2(gross * ratio));
          return Object.assign({}, item, { price: taxable, qty: 1 });
        });
        var adjusted = pricing.computeTotals(taxableItems, "");
        return {
          subtotal: totals.subtotal,
          discount,
          tax: adjusted.tax,
          cgst: adjusted.cgst,
          sgst: adjusted.sgst,
          total: round2(round2(totals.subtotal - discount) + adjusted.tax),
          lines: adjusted.lines
        };
      }
      exports.computeInvoiceFigures = function(order) {
        var totals = invoiceTotals(order);
        var lineRows = (order.items || []).map(function(it, index) {
          var line = totals.lines[index];
          return {
            name: it.name,
            sku: it.sku || "-",
            hsn: it.hsn || "-",
            qty: it.qty,
            price: it.price,
            gstPercent: line.gstPercent,
            line: round2(it.price * it.qty),
            lineTax: line.tax
          };
        });
        return {
          subtotal: totals.subtotal,
          discount: totals.discount,
          tax: totals.tax,
          cgst: totals.cgst,
          sgst: totals.sgst,
          total: totals.total,
          rows: lineRows
        };
      };
      exports.render = function(order) {
        var calc = exports.computeInvoiceFigures(order);
        var rowsHtml = "";
        calc.rows.forEach(function(r, idx) {
          rowsHtml += "<tr><td>" + (idx + 1) + "</td><td><strong>" + esc(r.name) + '</strong><div style="font-size:11px;color:#64748b">SKU: ' + esc(r.sku) + "</div></td><td>" + esc(r.hsn) + '</td><td class="r">' + r.qty + '</td><td class="r">\u20B9' + r.price.toFixed(2) + '</td><td class="r">' + r.gstPercent + '%</td><td class="r">\u20B9' + r.lineTax.toFixed(2) + '</td><td class="r"><strong>\u20B9' + r.line.toFixed(2) + "</strong></td></tr>";
        });
        var warnings = [];
        (order.items || []).forEach(function(item, index) {
          if (!Number.isFinite(item.gstRate) && config.tax.hsnSlabs[item.hsn] == null) {
            warnings.push("Line " + (index + 1) + " has no recorded GST rate or known HSN slab. The checkout default was used.");
          }
        });
        var labels = { subtotal: "Subtotal", tax: "GST", total: "Invoice total" };
        Object.keys(labels).forEach(function(key) {
          var recorded = Number(order[key]);
          if (order[key] == null || !Number.isFinite(recorded)) {
            warnings.push(labels[key] + " unavailable in the order ledger.");
            return;
          }
          var delta = round2(calc[key] - recorded);
          if (Math.abs(delta) >= 0.01) {
            warnings.push(labels[key] + " computed \u20B9" + calc[key].toFixed(2) + ", recorded \u20B9" + recorded.toFixed(2) + ", difference " + (delta > 0 ? "+\u20B9" : "-\u20B9") + Math.abs(delta).toFixed(2) + ".");
          }
        });
        var mismatchBanner = warnings.length ? '<div class="warn-box"><strong>Accountant Reconciliation Notice:</strong> ' + warnings.join("<br>") + "</div>" : "";
        return '<!doctype html><html><head><meta charset="utf-8"><title>Tax Invoice #' + order.id + " - " + esc(config.shop.name) + '</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;background:#f1f5f9;color:#0f172a;margin:0;padding:32px 16px}.sheet{max-width:780px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:32px;box-shadow:0 4px 12px rgba(15,23,42,0.06)}.hdr{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:18px;margin-bottom:20px}.shop-title{font-size:22px;font-weight:700;margin:0 0 4px 0;color:#0f172a}.meta{font-size:13px;color:#475569;line-height:1.5}.badge{display:inline-block;padding:4px 10px;border-radius:4px;font-size:11px;font-weight:700;text-transform:uppercase;background:#e2e8f0;color:#1e293b}.info-grid{display:flex;justify-content:space-between;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:14px 18px;margin-bottom:20px;font-size:13px}table{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px}th{background:#f1f5f9;color:#334155;font-weight:600;text-transform:uppercase;font-size:11px;letter-spacing:0.03em;padding:10px 8px;border-bottom:2px solid #cbd5e1;text-align:left}td{padding:10px 8px;border-bottom:1px solid #e2e8f0;vertical-align:top}.r{text-align:right}.totals-wrap{display:flex;justify-content:flex-end}.totals-table{width:320px;font-size:13px}.totals-table td{padding:6px 8px;border-bottom:1px solid #f1f5f9}.totals-table tr.grand td{font-size:16px;font-weight:700;border-top:2px solid #0f172a;border-bottom:none;padding-top:10px}.warn-box{margin-top:20px;padding:12px 16px;background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #dc2626;color:#991b1b;font-size:13px;border-radius:4px}.actions{margin-top:24px;padding-top:16px;border-top:1px dashed #cbd5e1;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#64748b}.btn-print{background:#0f172a;color:#fff;border:none;padding:8px 16px;border-radius:5px;cursor:pointer;font-size:13px;font-weight:600}@media print{body{background:#fff;padding:0}.sheet{border:none;box-shadow:none;padding:0}.btn-print{display:none}}</style></head><body><div class="sheet"><div class="hdr"><div><h1 class="shop-title">' + esc(config.shop.name) + '</h1><div class="meta">' + esc(config.shop.address) + "<br>Phone: " + esc(config.shop.phone) + "<br><strong>GSTIN: " + esc(config.shop.gstin) + "</strong> &middot; State: " + esc(config.shop.stateCode) + '</div></div><div style="text-align:right"><span class="badge">Tax Invoice</span><h2 style="margin:8px 0 2px 0;font-size:18px">INV-' + order.id + '</h2><div class="meta">Date: ' + esc(order.date) + "<br>Status: " + esc((order.status || "completed").toUpperCase()) + '</div></div></div><div class="info-grid"><div><strong>Billed To:</strong><br>' + esc(order.customer || "Walk-in Customer") + "</div><div><strong>Payment Mode:</strong><br>" + esc((order.paymentMode || "cash").toUpperCase()) + "</div><div><strong>Promo Applied:</strong><br>" + (order.coupon ? esc(order.coupon) : "None") + '</div></div><table><thead><tr><th>#</th><th>Item Description</th><th>HSN</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">GST %</th><th class="r">GST Amt</th><th class="r">Line Gross</th></tr></thead><tbody>' + rowsHtml + '</tbody></table><div class="totals-wrap"><table class="totals-table"><tr><td>Gross Subtotal</td><td class="r">\u20B9' + calc.subtotal.toFixed(2) + '</td></tr><tr><td>CGST + SGST (Total GST)</td><td class="r">\u20B9' + calc.tax.toFixed(2) + "</td></tr>" + (calc.discount ? "<tr><td>Coupon Discount (" + esc(order.coupon) + ')</td><td class="r" style="color:#16a34a">-\u20B9' + calc.discount.toFixed(2) + "</td></tr>" : "") + '<tr class="grand"><td>Invoice Total</td><td class="r">\u20B9' + calc.total.toFixed(2) + "</td></tr></table></div>" + mismatchBanner + '<div class="actions"><span>Computer generated tax invoice &middot; Subject to Pune Jurisdiction</span><button class="btn-print" onclick="window.print()">Print Invoice</button></div></div></body></html>';
      };
    }
  });

  // router.js
  var require_router = __commonJS({
    "router.js"(exports) {
      var routes = [];
      function register(method) {
        return (route, handler) => {
          if (route.startsWith("/admin")) return;
          const pattern = new RegExp("^/api" + route.replace(":id", "([0-9]+)") + "$");
          routes.push({ method, pattern, handler });
        };
      }
      exports.Router = () => ({ get: register("GET"), post: register("POST") });
      exports.request = (method, url, body, cb) => {
        const { pathname, searchParams } = new URL(url, location.href);
        const route = routes.find((r) => r.method === method && r.pattern.test(pathname));
        if (!route) return cb(404, { error: "Unknown demo operation" });
        if (body && [body.customer, body.note, body.coupon].some((v) => /[<>]/.test(v || ""))) return cb(400, { error: "Please use plain text." });
        let status = 200;
        const res = { status(n) {
          status = n;
          return this;
        }, json(data) {
          queueMicrotask(() => cb(status, data));
        } };
        route.handler({ body, query: Object.fromEntries(searchParams), params: { id: pathname.match(route.pattern)[1] } }, res);
      };
    }
  });

  // ../ShopLedger-GitHub/lib/inventory.js
  var require_inventory = __commonJS({
    "../ShopLedger-GitHub/lib/inventory.js"(exports) {
      var config = require_config();
      function find(products, id2) {
        for (var i = 0; i < products.length; i++) {
          if (products[i].id == id2) return products[i];
        }
        return null;
      }
      exports.find = find;
      function getSellableStock(product) {
        if (!product) return 0;
        var reserved = Number(product.reserved || 0);
        return Math.max(0, Number(product.stock || 0) - reserved);
      }
      exports.getSellableStock = getSellableStock;
      exports.check = function(products, items) {
        var requested = /* @__PURE__ */ new Map();
        for (var i = 0; i < items.length; i++) {
          var p = find(products, items[i].id);
          if (!p) return { ok: false, msg: "Unknown product " + items[i].id };
          var sellable = getSellableStock(p);
          var qty = (requested.get(p.id) || 0) + Number(items[i].qty);
          requested.set(p.id, qty);
          if (qty > sellable) {
            return {
              ok: false,
              msg: p.name + " is out of stock (" + sellable + " sellable available)"
            };
          }
        }
        return { ok: true };
      };
      exports.reserve = function(products, items) {
        for (var i = 0; i < items.length; i++) {
          var p = find(products, items[i].id);
          if (p) {
            p.stock -= Number(items[i].qty);
          }
        }
      };
      exports.release = function(products, items) {
        for (var i = 0; i < items.length; i++) {
          var p = find(products, items[i].id);
          if (p) p.stock = Number(p.stock) + Number(items[i].qty);
        }
      };
      exports.summarize = function(products) {
        var totalSkus = products.length;
        var outOfStockCount = 0;
        var lowStockCount = 0;
        var totalValuation = 0;
        for (var i = 0; i < products.length; i++) {
          var p = products[i];
          var sellable = getSellableStock(p);
          var reorder = p.reorderLevel || config.inventory.defaultReorderLevel;
          totalValuation += Number(p.stock || 0) * Number(p.price || 0);
          if (sellable === 0) {
            outOfStockCount++;
          } else if (sellable <= reorder) {
            lowStockCount++;
          }
        }
        return {
          totalSkus,
          outOfStockCount,
          lowStockCount,
          totalValuation: Math.round(totalValuation * 100) / 100
        };
      };
    }
  });

  // ../ShopLedger-GitHub/routes/products.js
  var require_products = __commonJS({
    "../ShopLedger-GitHub/routes/products.js"(exports, module) {
      var express = require_router();
      var store2 = require_store();
      var inventory = require_inventory();
      var tax = require_tax();
      var coupons = require_coupons();
      var router2 = express.Router();
      router2.get("/products", function(req, res) {
        var db = store2.read();
        var category = req.query.category;
        var search = (req.query.search || "").toLowerCase().trim();
        var list = (db.products || []).map(function(p) {
          return {
            id: p.id,
            sku: p.sku || "SKU-" + p.id,
            name: p.name,
            category: p.category || "General",
            unit: p.unit || "unit",
            hsn: p.hsn || "",
            gstPercent: tax.getSlabPercent(p),
            price: p.price,
            stock: p.stock,
            reserved: p.reserved || 0,
            sellable: inventory.getSellableStock(p),
            reorderLevel: p.reorderLevel || 10
          };
        });
        if (category && category !== "all") {
          list = list.filter(function(p) {
            return p.category.toLowerCase() === category.toLowerCase();
          });
        }
        if (search) {
          list = list.filter(function(p) {
            return p.name.toLowerCase().indexOf(search) !== -1 || p.sku.toLowerCase().indexOf(search) !== -1 || p.hsn.indexOf(search) !== -1;
          });
        }
        res.json(list);
      });
      router2.get("/coupons", function(req, res) {
        res.json(coupons.listActive());
      });
      module.exports = router2;
    }
  });

  // ../ShopLedger-GitHub/lib/dates.js
  var require_dates = __commonJS({
    "../ShopLedger-GitHub/lib/dates.js"(exports) {
      function pad2(n) {
        return ("0" + n).slice(-2);
      }
      exports.today = function() {
        var d = /* @__PURE__ */ new Date();
        return pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) + "/" + d.getFullYear();
      };
      exports.normalizeDateKey = function(str) {
        if (!str) return "";
        return String(str).trim().replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, "$3-$2-$1");
      };
      exports.getFiscalYear = function(dateStr) {
        var s = exports.normalizeDateKey(dateStr);
        var parts = s.split("-");
        if (parts.length !== 3) return "FY21-22";
        var month = parseInt(parts[1], 10);
        var year = parseInt(parts[0], 10);
        if (month >= 4) {
          return "FY" + String(year).slice(-2) + "-" + String(year + 1).slice(-2);
        }
        return "FY" + String(year - 1).slice(-2) + "-" + String(year).slice(-2);
      };
    }
  });

  // ../ShopLedger-GitHub/lib/ledger.js
  var require_ledger = __commonJS({
    "../ShopLedger-GitHub/lib/ledger.js"(exports) {
      var dates = require_dates();
      function round2(n) {
        return Math.round((Number(n) + 1e-9) * 100) / 100;
      }
      function findCustomer(db, id2) {
        if (!id2 || !db.customers) return null;
        for (var i = 0; i < db.customers.length; i++) {
          if (db.customers[i].id == id2) return db.customers[i];
        }
        return null;
      }
      exports.findCustomer = findCustomer;
      exports.listCustomers = function(db) {
        return (db.customers || []).map(function(c) {
          return {
            id: c.id,
            name: c.name,
            phone: c.phone,
            type: c.type || "Retail",
            gstin: c.gstin || "",
            creditLimit: c.creditLimit || 5e3,
            openingBalance: c.openingBalance || 0,
            totalBilled: c.totalBilled || 0,
            totalSettled: c.totalSettled || 0,
            balance: round2((c.openingBalance || 0) + (c.totalBilled || 0) - (c.totalSettled || 0))
          };
        });
      };
      exports.chargeOrderToKhata = function(db, customerId, orderTotal) {
        var c = findCustomer(db, customerId);
        if (!c) return { ok: false, error: "Customer account not found for Khata billing" };
        var currentBalance = round2((c.openingBalance || 0) + (c.totalBilled || 0) - (c.totalSettled || 0));
        var projected = round2(currentBalance + Number(orderTotal));
        if (c.creditLimit && projected > c.creditLimit) {
          return {
            ok: false,
            error: "Khata credit limit exceeded for " + c.name + " (Limit: \u20B9" + c.creditLimit + ", Projected: \u20B9" + projected.toFixed(2) + ")"
          };
        }
        c.totalBilled = round2((c.totalBilled || 0) + Number(orderTotal));
        c.balance = round2((c.openingBalance || 0) + c.totalBilled - (c.totalSettled || 0));
        return { ok: true, customer: c };
      };
      exports.reverseOrderDebit = function(db, customerId, orderTotal) {
        var c = findCustomer(db, customerId);
        if (!c) return;
        c.totalBilled = Math.max(0, round2((c.totalBilled || 0) - Number(orderTotal)));
        c.balance = round2((c.openingBalance || 0) + c.totalBilled - (c.totalSettled || 0));
      };
      exports.recordSettlement = function(db, customerId, amount, mode, note) {
        var c = findCustomer(db, customerId);
        if (!c) return { ok: false, error: "Customer not found" };
        if (typeof amount === "string" && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(amount.trim())) {
          amount = Number(amount);
        }
        if (!Number.isFinite(amount) || amount <= 0) {
          return { ok: false, error: "Settlement amount must be greater than zero" };
        }
        var paise = Math.round(round2(amount) * 100);
        var totalPaise = Math.round((c.totalSettled || 0) * 100) + paise;
        if (paise < 1 || !Number.isSafeInteger(paise) || !Number.isSafeInteger(totalPaise)) {
          return { ok: false, error: "Invalid settlement amount in paise" };
        }
        c.totalSettled = totalPaise / 100;
        c.balance = round2((c.openingBalance || 0) + (c.totalBilled || 0) - c.totalSettled);
        var entry = {
          id: db.nextSettlementId++,
          customerId: c.id,
          customerName: c.name,
          date: dates.today(),
          amount: paise / 100,
          mode: mode || "upi",
          note: note || "Khata settlement"
        };
        if (!db.settlements) db.settlements = [];
        db.settlements.unshift(entry);
        return {
          ok: true,
          settlement: entry,
          customer: c
        };
      };
    }
  });

  // ../ShopLedger-GitHub/routes/customers.js
  var require_customers = __commonJS({
    "../ShopLedger-GitHub/routes/customers.js"(exports, module) {
      var express = require_router();
      var store2 = require_store();
      var ledger = require_ledger();
      var router2 = express.Router();
      router2.get("/customers", function(req, res) {
        var db = store2.read();
        res.json({
          customers: ledger.listCustomers(db),
          settlements: (db.settlements || []).slice(0, 25)
        });
      });
      router2.post("/customers/:id/settle", function(req, res) {
        var db = store2.read();
        var body = req.body || {};
        var result = ledger.recordSettlement(
          db,
          req.params.id,
          body.amount,
          body.mode || "upi",
          body.note || ""
        );
        if (!result.ok) {
          return res.status(400).json({ error: result.error });
        }
        store2.appendAudit(
          db,
          "KHATA_SETTLEMENT",
          result.customer.name + " settled \u20B9" + result.settlement.amount + " via " + (body.mode || "upi").toUpperCase()
        );
        store2.write(db);
        res.status(201).json(result);
      });
      module.exports = router2;
    }
  });

  // ../ShopLedger-GitHub/lib/reports.js
  var require_reports = __commonJS({
    "../ShopLedger-GitHub/lib/reports.js"(exports) {
      var inventory = require_inventory();
      var ledger = require_ledger();
      var invoice2 = require_invoice();
      function round2(n) {
        return Math.round((Number(n) + 1e-9) * 100) / 100;
      }
      exports.getDashboardSummary = function(db) {
        var orders = db.orders || [];
        var activeOrders = orders.filter(function(o2) {
          return (o2.status || "completed") !== "cancelled";
        });
        var grossRevenue = 0;
        var totalTaxCollected = 0;
        var totalDiscountGiven = 0;
        var pendingCount = 0;
        var cancelledCount = 0;
        for (var i = 0; i < orders.length; i++) {
          var o = orders[i];
          if (o.status === "cancelled") {
            cancelledCount++;
            continue;
          }
          if (o.status === "pending") {
            pendingCount++;
          }
          grossRevenue += Number(o.total || 0);
          totalTaxCollected += Number(o.tax || 0);
          totalDiscountGiven += Number(o.discount || 0);
        }
        var customers = ledger.listCustomers(db);
        var totalKhataReceivable = 0;
        for (var j = 0; j < customers.length; j++) {
          totalKhataReceivable += Number(customers[j].balance || 0);
        }
        var invSummary = inventory.summarize(db.products || []);
        var recon = exports.getGstReconciliation(db);
        return {
          grossRevenue: round2(grossRevenue),
          totalTaxCollected: round2(totalTaxCollected),
          totalDiscountGiven: round2(totalDiscountGiven),
          totalOrders: orders.length,
          activeOrdersCount: activeOrders.length,
          pendingCount,
          cancelledCount,
          totalKhataReceivable: round2(totalKhataReceivable),
          inventory: invSummary,
          reconciliationMismatchCount: recon.mismatchCount,
          reconciliationTotalDelta: recon.totalDelta
        };
      };
      exports.getGstReconciliation = function(db) {
        var orders = db.orders || [];
        var rows = [];
        var mismatchCount = 0;
        var totalDelta = 0;
        for (var i = 0; i < orders.length; i++) {
          var o = orders[i];
          if (o.status === "cancelled") continue;
          var inv = invoice2.computeInvoiceFigures(o);
          var delta = round2(inv.total - Number(o.total || 0));
          var taxDelta = round2(inv.tax - Number(o.tax || 0));
          var matched = Math.abs(delta) < 0.01 && Math.abs(taxDelta) < 0.01;
          if (!matched) {
            mismatchCount++;
            totalDelta = round2(totalDelta + Math.abs(delta));
          }
          rows.push({
            orderId: o.id,
            date: o.date,
            customer: o.customer || "Walk-in",
            coupon: o.coupon || "",
            ledgerSubtotal: round2(o.subtotal),
            ledgerDiscount: round2(o.discount),
            ledgerTax: round2(o.tax),
            ledgerTotal: round2(o.total),
            invoiceDiscount: inv.discount,
            invoiceTax: inv.tax,
            invoiceTotal: inv.total,
            delta,
            matched
          });
        }
        return {
          totalChecked: rows.length,
          mismatchCount,
          totalDelta,
          rows
        };
      };
    }
  });

  // ../ShopLedger-GitHub/routes/reports.js
  var require_reports2 = __commonJS({
    "../ShopLedger-GitHub/routes/reports.js"(exports, module) {
      var express = require_router();
      var config = require_config();
      var store2 = require_store();
      var reports = require_reports();
      var pricing = require_pricing();
      var coupons = require_coupons();
      var router2 = express.Router();
      router2.get("/reports/dashboard", function(req, res) {
        var db = store2.read();
        res.json({
          shop: config.shop,
          summary: reports.getDashboardSummary(db),
          recentAudit: (db.auditLog || []).slice(0, 12)
        });
      });
      router2.get("/reports/gst-reconciliation", function(req, res) {
        var db = store2.read();
        res.json(reports.getGstReconciliation(db));
      });
      router2.post("/pricing/preview", function(req, res) {
        var db = store2.read();
        var body = req.body || {};
        var rawItems = body.items || [];
        var resolved = [];
        for (var i = 0; i < rawItems.length; i++) {
          var p = null;
          for (var j = 0; j < db.products.length; j++) {
            if (db.products[j].id == rawItems[i].id) {
              p = db.products[j];
              break;
            }
          }
          if (p && rawItems[i].qty > 0) {
            resolved.push({
              id: p.id,
              name: p.name,
              hsn: p.hsn,
              price: p.price,
              qty: Number(rawItems[i].qty)
            });
          }
        }
        var sub = pricing.subtotal(resolved);
        var code = coupons.normalizeCode(body.coupon);
        var couponStatus = coupons.validate(code, sub);
        var totals = pricing.computeTotals(resolved, couponStatus.valid ? code : "");
        res.json({
          totals,
          couponStatus
        });
      });
      router2.get("/admin/export", function(req, res) {
        if (req.query.key != config.adminKey) return res.sendStatus(403);
        res.json(store2.read());
      });
      module.exports = router2;
    }
  });

  // ../ShopLedger-GitHub/lib/orders.js
  var require_orders = __commonJS({
    "../ShopLedger-GitHub/lib/orders.js"(exports) {
      var dates = require_dates();
      var inventory = require_inventory();
      var ledger = require_ledger();
      exports.add = function(db, orderData) {
        var order = {
          id: db.nextOrderId++,
          date: orderData.date || dates.today(),
          customer: orderData.customer || "Walk-in",
          customerId: orderData.customerId || null,
          paymentMode: orderData.paymentMode || "cash",
          status: orderData.status || "completed",
          items: orderData.items || [],
          coupon: orderData.coupon || "",
          subtotal: orderData.subtotal,
          discount: orderData.discount,
          tax: orderData.tax,
          total: orderData.total
        };
        db.orders.push(order);
        return order;
      };
      exports.get = function(db, id2) {
        for (var i = 0; i < db.orders.length; i++) {
          if (db.orders[i].id == id2) return db.orders[i];
        }
        return null;
      };
      exports.cancel = function(db, id2, reason) {
        var order = exports.get(db, id2);
        if (!order) return { ok: false, error: "Order not found" };
        if (order.status === "cancelled") {
          return { ok: false, error: "Order #" + order.id + " is already cancelled" };
        }
        order.status = "cancelled";
        order.cancelledAt = dates.today();
        order.cancelReason = reason || "Cancelled by operator";
        inventory.release(db.products, order.items);
        if (order.paymentMode === "khata" && order.customerId) {
          ledger.reverseOrderDebit(db, order.customerId, order.total);
        }
        return { ok: true, order };
      };
      exports.list = function(db, filters) {
        var opts = filters || {};
        var list = db.orders.slice();
        if (opts.status && opts.status !== "all") {
          list = list.filter(function(o) {
            return (o.status || "completed") === opts.status;
          });
        }
        if (opts.search) {
          var q = String(opts.search).toLowerCase().trim();
          list = list.filter(function(o) {
            var idMatch = String(o.id).indexOf(q) !== -1;
            var custMatch = String(o.customer || "Walk-in").toLowerCase().indexOf(q) !== -1;
            var couponMatch = String(o.coupon || "").toLowerCase().indexOf(q) !== -1;
            return idMatch || custMatch || couponMatch;
          });
        }
        if (opts.from) {
          var fromKey = dates.normalizeDateKey(opts.from);
          list = list.filter(function(o) {
            return dates.normalizeDateKey(o.date) >= fromKey;
          });
        }
        if (opts.to) {
          var toKey = dates.normalizeDateKey(opts.to);
          list = list.filter(function(o) {
            return dates.normalizeDateKey(o.date) <= toKey;
          });
        }
        return list.sort(function(a, b) {
          var aKey = dates.normalizeDateKey(a.date);
          var bKey = dates.normalizeDateKey(b.date);
          if (aKey === bKey) return b.id - a.id;
          return aKey < bKey ? 1 : -1;
        });
      };
    }
  });

  // ../ShopLedger-GitHub/routes/orders.js
  var require_orders2 = __commonJS({
    "../ShopLedger-GitHub/routes/orders.js"(exports, module) {
      var express = require_router();
      var store2 = require_store();
      var inventory = require_inventory();
      var pricing = require_pricing();
      var coupons = require_coupons();
      var orders = require_orders();
      var ledger = require_ledger();
      var router2 = express.Router();
      router2.get("/orders", function(req, res) {
        var db = store2.read();
        var filters = {
          status: req.query.status || "all",
          search: req.query.search || "",
          from: req.query.from || "",
          to: req.query.to || ""
        };
        res.json(orders.list(db, filters));
      });
      router2.get("/orders/:id", function(req, res) {
        var db = store2.read();
        var o = orders.get(db, req.params.id);
        if (!o) return res.status(404).json({ error: "Order not found" });
        res.json(o);
      });
      router2.post("/orders", function(req, res) {
        var db = store2.read();
        var body = req.body || {};
        var items = [];
        if (!body.items || !body.items.length) {
          return res.status(400).json({ error: "Pick at least one item to place an order" });
        }
        for (var i = 0; i < body.items.length; i++) {
          var p = inventory.find(db.products, body.items[i].id);
          if (!p) {
            return res.status(400).json({ error: "Unknown product ID " + body.items[i].id });
          }
          var q = parseInt(body.items[i].qty, 10);
          if (!q || q < 1) q = 1;
          items.push({
            id: p.id,
            sku: p.sku,
            name: p.name,
            hsn: p.hsn,
            price: p.price,
            qty: q
          });
        }
        var stock = inventory.check(db.products, items);
        if (!stock.ok) {
          return res.status(409).json({ error: stock.msg });
        }
        var sub = pricing.subtotal(items);
        var rawCoupon = coupons.normalizeCode(body.coupon);
        if (rawCoupon) {
          var checkCoupon = coupons.validate(rawCoupon, sub);
          if (!checkCoupon.valid) {
            return res.status(400).json({ error: checkCoupon.error });
          }
        }
        var totals = pricing.computeTotals(items, rawCoupon);
        var paymentMode = (body.paymentMode || "cash").toLowerCase();
        var customerName = (body.customer || "").trim() || "Walk-in";
        var customerId = body.customerId ? Number(body.customerId) : null;
        if (customerId) {
          var custObj = ledger.findCustomer(db, customerId);
          if (custObj) {
            customerName = custObj.name;
          }
        }
        if (paymentMode === "khata") {
          if (!customerId) {
            return res.status(400).json({ error: "Select a registered Khata customer account for credit billing" });
          }
          var khataRes = ledger.chargeOrderToKhata(db, customerId, totals.total);
          if (!khataRes.ok) {
            return res.status(409).json({ error: khataRes.error });
          }
        }
        inventory.reserve(db.products, items);
        var order = orders.add(db, {
          customer: customerName,
          customerId,
          paymentMode,
          status: body.status || "completed",
          items,
          coupon: rawCoupon,
          subtotal: totals.subtotal,
          discount: totals.discount,
          tax: totals.tax,
          total: totals.total
        });
        store2.appendAudit(db, "ORDER_CREATED", "Order #" + order.id + " (" + customerName + ") \u20B9" + order.total.toFixed(2));
        store2.write(db);
        res.status(201).json(order);
      });
      router2.post("/orders/:id/cancel", function(req, res) {
        var db = store2.read();
        var reason = req.body && req.body.reason ? req.body.reason : "Cancelled from order desk";
        var result = orders.cancel(db, req.params.id, reason);
        if (!result.ok) {
          return res.status(400).json({ error: result.error });
        }
        store2.appendAudit(db, "ORDER_CANCELLED", "Order #" + result.order.id + " cancelled");
        store2.write(db);
        res.json(result.order);
      });
      module.exports = router2;
    }
  });

  // entry.js
  var store = require_store();
  var invoice = require_invoice();
  var router = require_router();
  require_products();
  require_customers();
  require_reports2();
  require_orders2();
  var id = new URLSearchParams(location.search).get("invoice");
  if (id) {
    const order = store.read().orders.find((o) => String(o.id) === id);
    document.open();
    document.write(order ? invoice.render(order) : '<p>Order unavailable in this browser. <a href="./">Back to demo</a></p>');
    document.close();
  } else {
    window.demo = router;
    document.querySelector("#reset-demo").onclick = () => {
      if (confirm("Restore sample orders, balances and stock?")) store.reset();
    };
    const script = document.createElement("script");
    script.src = "app.js";
    document.body.append(script);
  }
})();
