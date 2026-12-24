
from django.shortcuts import render, redirect
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm
from django.contrib import messages
from .models import Product


def home(request):
    products = Product.objects.filter(
        is_active=True
    ).order_by("-created_at")

    return render(
        request,
        "store/index.html",
        {"products": products}
    )


def register(request):
    if request.user.is_authenticated:
        return redirect("home")

    if request.method == "POST":
        form = UserCreationForm(request.POST)

        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(
                request,
                "Your NovaCart account has been created successfully!"
            )
            return redirect("home")
    else:
        form = UserCreationForm()

    return render(
        request,
        "store/register.html",
        {"form": form}
    )
