
from django.shortcuts import render


def home(request):
    products = [
        {
            "id": 1,
            "name": "Premium Wireless Headphones",
            "category": "Electronics",
            "price": 2499,
            "old_price": 3999,
            "badge": "BESTSELLER",
            "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=85",
        },
        {
            "id": 2,
            "name": "Smart Fitness Watch",
            "category": "Accessories",
            "price": 3299,
            "old_price": 4999,
            "badge": "TRENDING",
            "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=85",
        },
        {
            "id": 3,
            "name": "Classic Everyday Sneakers",
            "category": "Fashion",
            "price": 1899,
            "old_price": 2799,
            "badge": "POPULAR",
            "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85",
        },
        {
            "id": 4,
            "name": "Minimal Desk Lamp",
            "category": "Home & Living",
            "price": 1299,
            "old_price": 1999,
            "badge": "NEW",
            "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&auto=format&fit=crop&q=85",
        },
    ]

    return render(request, "store/index.html", {
        "products": products,
    })
