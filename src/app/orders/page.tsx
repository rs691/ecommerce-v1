import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const mockOrders = [
    {
        id: 'ORD-12345',
        date: 'June 15, 2024',
        status: 'Delivered',
        total: 1280.00,
        items: [
            { name: 'Heirloom Walnut Table', quantity: 1 },
            { name: 'Gourmet Cutting Board', quantity: 1 },
        ]
    },
    {
        id: 'ORD-67890',
        date: 'May 20, 2024',
        status: 'Delivered',
        total: 250.00,
        items: [
            { name: 'Artisan Oak Chair', quantity: 1 }
        ]
    },
];

function formatPrice(price: number) {
  return price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function OrdersPage() {
    // In a real app, you'd fetch orders for the authenticated user.
    return (
        <div className="container py-12 max-w-4xl">
            <h1 className="text-4xl font-bold font-headline mb-8">Your Orders</h1>
            <div className="space-y-8">
                {mockOrders.length > 0 ? mockOrders.map(order => (
                    <Card key={order.id}>
                        <CardHeader className="flex flex-row justify-between items-start">
                            <div>
                                <CardTitle>{order.id}</CardTitle>
                                <CardDescription>Date: {order.date}</CardDescription>
                            </div>
                            <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'} className="bg-accent text-accent-foreground">{order.status}</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between text-sm">
                                        <p className="text-muted-foreground">{item.name} (x{item.quantity})</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end font-bold">
                            Total: {formatPrice(order.total)}
                        </CardFooter>
                    </Card>
                )) : (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <p className="text-muted-foreground">You haven't placed any orders yet.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
