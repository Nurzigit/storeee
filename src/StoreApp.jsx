import React from "react";
export default function StoreApp() {
    const products = [
      {
        id: 1,
        name: "Беспроводные наушники",
        price: 18990,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        description: "Удобные наушники с чистым звуком и долгой работой от батареи.",
      },
      {
        id: 2,
        name: "Смарт-часы",
        price: 24990,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        description: "Следите за активностью, уведомлениями и здоровьем каждый день.",
      },
      {
        id: 3,
        name: "Механическая клавиатура",
        price: 32990,
        image:
          "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80",
        description: "Надёжная клавиатура для работы и игр с приятным ходом клавиш.",
      },
      {
        id: 4,
        name: "Игровая мышь",
        price: 14990,
        image:
          "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
        description: "Лёгкая и точная мышь с эргономичным дизайном.",
      },
    ];
  
    const [cart, setCart] = React.useState([]);
    const [search, setSearch] = React.useState("");
  
    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  
    const addToCart = (product) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
  
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
  
        return [...prev, { ...product, quantity: 1 }];
      });
    };
  
    const increaseQuantity = (id) => {
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    };
  
    const decreaseQuantity = (id) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0)
      );
    };
  
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
    const formatPrice = (value) => `${value.toLocaleString("ru-RU")} ₸`;
  
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
            <div>
              <h1 className="text-2xl font-bold">Tech Store</h1>
              <p className="text-sm text-slate-500">Простой интернет-магазин на React</p>
            </div>
  
            <div className="flex items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-lg">
              <span className="text-sm">Корзина</span>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-900">
                {totalItems}
              </span>
            </div>
          </div>
        </header>
  
        <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_360px]">
          <section>
            <div className="mb-6 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Каталог товаров</h2>
                  <p className="text-sm text-slate-500">Выберите товар и добавьте его в корзину</p>
                </div>
  
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Поиск товара..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400 md:max-w-xs"
                />
              </div>
            </div>
  
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-full object-cover"
                  />
  
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{product.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold">{formatPrice(product.price)}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
                      >
                        В корзину
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
  
          <aside className="h-fit rounded-3xl bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <div className="mb-4 border-b pb-4">
              <h2 className="text-xl font-semibold">Ваш заказ</h2>
              <p className="text-sm text-slate-500">Товары, которые вы выбрали</p>
            </div>
  
            {cart.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                Корзина пока пуста.
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{formatPrice(item.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="h-8 w-8 rounded-full bg-slate-100 text-lg"
                        >
                          -
                        </button>
                        <span className="min-w-6 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="h-8 w-8 rounded-full bg-slate-100 text-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
  
                <div className="rounded-2xl bg-slate-900 p-4 text-white">
                  <div className="flex items-center justify-between text-sm">
                    <span>Товаров</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-lg font-semibold">
                    <span>Итого</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <button className="mt-4 w-full rounded-2xl bg-white px-4 py-3 font-medium text-slate-900 transition hover:bg-slate-100">
                    Оформить заказ
                  </button>
                </div>
              </div>
            )}
          </aside>
        </main>
      </div>
    );
  }
  