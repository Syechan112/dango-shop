import { SalesReportMetrics, OrderStatus, Order, OrderItem } from '../../types';
import { initialStore } from './keys';
import { getOrders } from './orderApi';
import { getProducts } from './productApi';

export async function getSalesReport(): Promise<SalesReportMetrics> {
  const orders = await getOrders();
  const products = await getProducts(initialStore.id);

  // Paid & completed orders generate revenue
  const validOrders = orders.filter((o) => o.payment_status === 'verified' && o.order_status !== 'cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.total_amount, 0);

  const pendingOrdersCount = orders.filter(
    (o) => o.order_status === 'pending_payment' || o.order_status === 'waiting_verification'
  ).length;
  const completedOrdersCount = orders.filter((o) => o.order_status === 'completed').length;
  
  // Unique customers by name or phone
  const customerSet = new Set(orders.map((o) => o.customer_phone || o.customer_name));
  const totalCustomers = customerSet.size;

  const averageOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

  // Sales by Date (last 7 days grouped)
  const dateMap: { [d: string]: { amount: number; count: number } } = {};
  validOrders.forEach((o) => {
    const d = o.created_at.slice(0, 10);
    if (!dateMap[d]) dateMap[d] = { amount: 0, count: 0 };
    dateMap[d].amount += o.total_amount;
    dateMap[d].count += 1;
  });

  const salesByDate = Object.entries(dateMap).map(([date, val]) => ({
    date,
    amount: val.amount,
    count: val.count,
  }));

  // Status distribution
  const statusMap: { [k in OrderStatus]?: number } = {};
  orders.forEach((o: Order) => {
    statusMap[o.order_status] = (statusMap[o.order_status] || 0) + 1;
  });
  const statusDistribution = (Object.keys(statusMap) as OrderStatus[]).map((st) => ({
    status: st,
    count: statusMap[st] || 0,
  }));

  // Best-selling products
  const productSalesMap: { [id: string]: { qty: number; rev: number } } = {};
  validOrders.forEach((o: Order) => {
    o.items?.forEach((it: OrderItem) => {
      if (!productSalesMap[it.product_id]) {
        productSalesMap[it.product_id] = { qty: 0, rev: 0 };
      }
      productSalesMap[it.product_id].qty += it.quantity;
      productSalesMap[it.product_id].rev += it.subtotal;
    });
  });

  const bestSellingProducts = Object.entries(productSalesMap)
    .map(([pid, data]) => {
      const prod = products.find((p) => p.id === pid) || {
        id: pid,
        store_id: initialStore.id,
        category_id: '',
        name: 'Classic Dango',
        slug: 'classic',
        description: '',
        price: 35000,
        stock: 10,
        image_url: '',
        is_active: true,
        created_at: '',
        updated_at: '',
      };
      return {
        product: prod,
        quantitySold: data.qty,
        totalRevenue: data.rev,
      };
    })
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 5);

  return {
    totalRevenue,
    totalOrders: orders.length,
    pendingOrdersCount,
    completedOrdersCount,
    totalCustomers,
    averageOrderValue,
    salesByDate,
    statusDistribution,
    bestSellingProducts,
  };
}
