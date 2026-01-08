import numpy as np

class MarketSimulator:
    def __init__(self):
        self.mid_price = 100.0
        self.inventory = 0
        self.pnl = 0.0
        self.risk_aversion = 0.1  # Gamma
        self.volatility = 2.0     # Sigma
        
    def get_next_price(self):
        # Simulating price movement using Random Walk
        change = np.random.normal(0, 0.5)
        self.mid_price += change
        return round(self.mid_price, 2)

    def calculate_avellaneda_stoikov(self):
        # Math: Reservation Price = MidPrice - (Inventory * Gamma * Sigma^2)
        # As inventory increases, the reservation price drops to encourage selling
        res_price = self.mid_price - (self.inventory * self.risk_aversion * (self.volatility ** 2))
        
        # Calculate Spread
        spread = self.risk_aversion * (self.volatility ** 2)
        
        bid = res_price - (spread / 2)
        ask = res_price + (spread / 2)
        return round(bid, 2), round(ask, 2)

    def execute_trade(self, side, price):
        # Simple simulation: if we 'buy', inventory goes up, P&L reflects cost
        if side == "buy":
            self.inventory += 1
            self.pnl -= price
        else:
            self.inventory -= 1
            self.pnl += price
        return self.pnl