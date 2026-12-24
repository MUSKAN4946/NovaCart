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
            "symbol": "🎧",
        },
        {
            "id": 2,
            "name": "Smart Fitness Watch",
            "category": "Accessories",
            "price": 3299,
            "old_price": 4999,
            "badge": "TRENDING",
            "symbol": "⌚",
        },
        {
            "id": 3,
            "name": "Classic Everyday Sneakers",
            "category": "Fashion",
            "price": 1899,
            "old_price": 2799,
            "badge": "POPULAR",
            "symbol": "👟",
        },
        {
            "id": 4,
            "name": "Minimal Desk Lamp",
            "category": "Home & Living",
            "price": 1299,
            "old_price": 1999,
            "badge": "NEW",
            "symbol": "💡",
        },
    ]

    return render(request, "store/index.html", {
        "products": products,
    })