import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Order {
  id: string
  productId: string
  productName: string
  packageName: string
  price: string
  status: 'pending' | 'approved'
  timestamp: number
}

interface UserState {
  exp: number
  level: number
  totalBuys: number
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'status' | 'timestamp'>) => void
  approveOrder: (orderId: string) => void
}

export const useStore = create<UserState>()(
  persist(
    (set) => ({
      exp: 0,
      level: 1,
      totalBuys: 0,
      orders: [],
      addOrder: (orderData) => set((state) => ({
        orders: [
          ...state.orders,
          {
            ...orderData,
            id: Math.random().toString(36).substr(2, 9),
            status: 'pending',
            timestamp: Date.now()
          }
        ]
      })),
      approveOrder: (orderId) => set((state) => {
        const order = state.orders.find(o => o.id === orderId)
        if (!order || order.status === 'approved') return state

        const newTotalBuys = state.totalBuys + 1
        const gainedExp = 100
        const newExp = state.exp + gainedExp
        const newLevel = Math.floor(newExp / 500) + 1
        
        // Bonus currency logic: "every 20 buys gets a free 500 in game currency"
        // This would be handled by admin, but we can track the count
        
        return {
          orders: state.orders.map(o => o.id === orderId ? { ...o, status: 'approved' } : o),
          totalBuys: newTotalBuys,
          exp: newExp,
          level: newLevel
        }
      }),
    }),
    {
      name: 'solo-leveling-store',
    }
  )
)
