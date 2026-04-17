from flask import Flask, jsonify
from flask_cors import CORS
import MetaTrader5 as mt5
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# 🔹 CONNECT TO MT5
def connect_mt5():
    if not mt5.initialize():
        return False, f"MT5 init failed: {mt5.last_error()}"

    account = mt5.account_info()
    if account is None:
        return False, "Not logged into MT5"

    return True, account


# 🔹 GET ALL TRADES (LIVE + CLOSED)
@app.route('/trades')
def get_trades():
    ok, account = connect_mt5()
    if not ok:
        return jsonify({"error": account}), 500

    # ==========================
    # 🟢 OPEN TRADES (LIVE)
    # ==========================
    positions = mt5.positions_get()
    open_trades = []

    if positions:
        for p in positions:
            open_trades.append({
                "ticket": str(p.ticket),
                "symbol": p.symbol,
                "type": "BUY" if p.type == 0 else "SELL",
                "volume": p.volume,

                "entry_price": p.price_open,
                "exit_price": p.price_current,

                "stop_loss": p.sl,
                "take_profit": p.tp,

                "profit": round(p.profit, 2),
                "commission": 0,
                "swap": round(p.swap, 2),
                "net_profit": round(p.profit + p.swap, 2),

                "open_time": datetime.fromtimestamp(p.time).strftime("%Y-%m-%d %H:%M:%S"),
                "close_time": "",

                "status": "OPEN",

                "strategy": "",
                "notes": ""
            })

    # ==========================
    # 🔴 CLOSED TRADES
    # ==========================
    from_date = datetime.now() - timedelta(days=90)
    to_date = datetime.now()

    deals = mt5.history_deals_get(from_date, to_date)
    closed_trades = []

    if deals:
        for d in deals:
            if d.symbol == "":
                continue

            closed_trades.append({
                "ticket": str(d.ticket),
                "symbol": d.symbol,
                "type": "BUY" if d.type == 0 else "SELL",
                "volume": d.volume,

                "entry_price": d.price,
                "exit_price": d.price,

                "stop_loss": 0,
                "take_profit": 0,

                "profit": round(d.profit, 2),
                "commission": round(d.commission, 2),
                "swap": round(d.swap, 2),
                "net_profit": round(d.profit + d.swap + d.commission, 2),

                "open_time": datetime.fromtimestamp(d.time).strftime("%Y-%m-%d %H:%M:%S"),
                "close_time": datetime.fromtimestamp(d.time).strftime("%Y-%m-%d %H:%M:%S"),

                "status": "CLOSED",

                "strategy": "",
                "notes": ""
            })

    # ==========================
    # 🧾 ACCOUNT INFO
    # ==========================
    account_data = {
        "name": account.name,
        "balance": account.balance,
        "equity": account.equity,
        "profit": round(account.profit, 2),
        "server": account.server,
        "login": account.login
    }

    mt5.shutdown()

    return jsonify({
        "open_trades": open_trades,
        "closed_trades": closed_trades,
        "account": account_data
    })


# 🔹 STATUS CHECK
@app.route('/status')
def status():
    ok, info = connect_mt5()
    if not ok:
        return jsonify({"connected": False, "error": str(info)})
    mt5.shutdown()
    return jsonify({"connected": True})


# 🔹 RUN SERVER
if __name__ == '__main__':
    print("🚀 Flask MT5 Server running at http://localhost:5000")
    app.run(port=5000, debug=True)