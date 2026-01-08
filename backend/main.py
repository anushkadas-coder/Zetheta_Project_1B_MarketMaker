from flask import Flask, jsonify
from flask_cors import CORS
from engine import MarketSimulator

app = Flask(__name__)
CORS(app)

sim = MarketSimulator()

@app.route('/tick', methods=['GET'])
def get_tick():
    # Every 'tick' simulates a second in the market
    price = sim.get_next_price()
    bid, ask = sim.calculate_avellaneda_stoikov()
    
    # Simple auto-trade logic for simulation
    # In a real scenario, this would wait for market orders
    return jsonify({
        "mid_price": price,
        "bid": bid,
        "ask": ask,
        "inventory": sim.inventory,
        "pnl": round(sim.pnl, 2)
    })

if __name__ == '__main__':
    app.run(port=5000, debug=True)