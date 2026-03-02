import { computed, inject } from '@angular/core';
import { Product } from './models/products';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { CartItem } from './models/cart';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { SignInParams, SignUpParams, User } from './models/user';
import { Router } from '@angular/router';
import { Order } from './models/order';
import { withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParams, UserReview } from './models/user-review';
import { FilterParams } from './models/filter-params';
import { tap } from 'rxjs';
import { SeoManager } from './services/seo-manager';

export type EcommerceState = {
  products: Product[];
  category: string;
  searchTerm: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
  user: User | undefined;
  loading: boolean;
  selectedProductId: string | undefined;
  writeReview: boolean;
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },
  // initial state
  withState({
    products: [
      {
        id: 'p001',
        name: 'Wireless Bluetooth Headphones',
        description: 'Over-ear noise-cancelling headphones with 30-hour battery life.',
        price: 79.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1677158265072-5d15db9e23b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBibHVldG9vdGglMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww',
        rating: 4.5,
        reviewCount: 128,
        inStock: true,
        category: 'Electronics',
        reviews: [
          {
            id: 'r001',
            productId: 'p001',
            userName: 'Michael O.',
            userImageUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            title: 'Amazing sound quality',
            comment: 'The noise cancellation is excellent and battery lasts all week.',
            reviewDate: new Date('2025-11-12'),
          },
          {
            id: 'r002',
            productId: 'p001',
            userName: 'Sarah K.',
            userImageUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
            rating: 4,
            title: 'Very comfortable',
            comment: 'Great for long flights. Slightly bulky but worth it.',
            reviewDate: new Date('2026-01-05'),
          },
        ],
      },
      {
        id: 'p002',
        name: 'Smart Fitness Watch',
        description: 'Track your heart rate, sleep, and workouts with this sleek smartwatch.',
        price: 129.99,
        imageUrl:
          'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=800&auto=format&fit=crop',
        rating: 4.2,
        reviewCount: 86,
        inStock: true,
        category: 'Wearables',
        reviews: [
          {
            id: 'r003',
            productId: 'p002',
            userName: 'Daniel A.',
            userImageUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
            rating: 4,
            title: 'Great fitness tracking',
            comment: 'Accurate heart rate and step tracking. App could be better.',
            reviewDate: new Date('2025-10-22'),
          },
          {
            id: 'r004',
            productId: 'p002',
            userName: 'Linda P.',
            userImageUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
            rating: 5,
            title: 'Perfect daily companion',
            comment: 'I use it every day for workouts and sleep monitoring.',
            reviewDate: new Date('2026-02-14'),
          },
        ],
      },
      {
        id: 'p003',
        name: 'Ergonomic Office Chair',
        description: 'Adjustable lumbar support chair designed for long work sessions.',
        price: 199.0,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1678074057896-eee996d4a23e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RnVybml0dXJlfGVufDB8fDB8fHww',
        rating: 4.7,
        reviewCount: 54,
        inStock: false,
        category: 'Furniture',
        reviews: [
          {
            id: 'r005',
            productId: 'p003',
            userName: 'James T.',
            userImageUrl: 'https://randomuser.me/api/portraits/men/12.jpg',
            rating: 5,
            title: 'Back pain gone',
            comment: 'Best chair I’ve owned. Lumbar support is excellent.',
            reviewDate: new Date('2025-09-03'),
          },
        ],
      },
      {
        id: 'p004',
        name: 'Stainless Steel Water Bottle',
        description: 'Insulated bottle that keeps drinks cold for 24 hours or hot for 12.',
        price: 24.5,
        imageUrl:
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3RhaW5sZXNzJTIwU3RlZWwlMjBXYXRlciUyMEJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.8,
        reviewCount: 210,
        inStock: true,
        category: 'Lifestyle',
        reviews: [
          {
            id: 'r006',
            productId: 'p004',
            userName: 'Emily R.',
            userImageUrl: 'https://randomuser.me/api/portraits/women/21.jpg',
            rating: 5,
            title: 'Keeps water cold all day',
            comment: 'Perfect for the gym and travel. No leaks.',
            reviewDate: new Date('2026-01-28'),
          },
        ],
      },
      {
        id: 'p005',
        name: 'Mechanical Gaming Keyboard',
        description: 'RGB backlit mechanical keyboard with blue switches.',
        price: 89.99,
        imageUrl:
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
        rating: 4.6,
        reviewCount: 173,
        inStock: true,
        category: 'Electronics',
        reviews: [
          {
            id: 'r007',
            productId: 'p005',
            userName: 'Kevin S.',
            userImageUrl: 'https://randomuser.me/api/portraits/men/41.jpg',
            rating: 5,
            title: 'Great for gaming',
            comment: 'Clicky keys and RGB look amazing on my setup.',
            reviewDate: new Date('2025-12-11'),
          },
          {
            id: 'r008',
            productId: 'p005',
            userName: 'Natalie W.',
            userImageUrl: 'https://randomuser.me/api/portraits/women/33.jpg',
            rating: 4,
            title: 'Very responsive',
            comment: 'Love typing on it, but it’s a bit loud.',
            reviewDate: new Date('2026-02-02'),
          },
        ],
      },
    ],
    category: 'all',
    searchTerm: '',
    wishlistItems: [],
    cartItems: [],
    user: undefined,
    loading: false,
    selectedProductId: undefined,
    writeReview: false,
  } as EcommerceState),
  // withStorageSync({
  //   key: 'modern-store',
  //   select: ({ wishlistItems, cartItems, user }) => ({
  //     wishlistItems,
  //     cartItems,
  //     user,
  //   }),
  //   storage: () => localStorage,
  // }),
  withComputed(
    ({ category, products, wishlistItems, cartItems, selectedProductId, searchTerm }) => ({
      filteredProducts: computed(() => {
        let list = products();
        if (category() !== 'all') {
          list = list.filter(
            (p) => p.category.toLocaleLowerCase() === category().toLocaleLowerCase(),
          );
        }
        const term = searchTerm()?.toLowerCase().trim();
        if (term) {
          list = list.filter(
            (p) =>
              p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term),
          );
        }
        return list;
      }),
      wishlistItemsCount: computed(() => wishlistItems().length),
      cartItemsCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
      selectedProduct: computed(() => products().find((p) => p.id === selectedProductId())),
    }),
  ),
  withMethods(
    (
      store,
      toaster = inject(Toaster),
      matDialog = inject(MatDialog),
      router = inject(Router),
      seoManager = inject(SeoManager),
    ) => ({
      setParams: rxMethod<FilterParams>((source$) =>
        source$.pipe(
          tap((params) => {
            const { category, searchTerm } = params;
            patchState(store, {
              category,
              searchTerm,
            });
          }),
        ),
      ),
      setProductsListSeoTags: signalMethod<string | undefined>((category) => {
        const categoryName = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';
        const description = category
          ? `Browse ${category} products at Modern Store`
          : 'Browse our collection of products';
        seoManager.updateSeoTags({
          title: `${categoryName}`,
          description,
        });
      }),
      setCategory: signalMethod<string>((category) => {
        patchState(store, {
          category,
        });
      }),
      setSearchTerm: signalMethod<string>((searchTerm) => {
        patchState(store, { searchTerm });
      }),
      setProductId: signalMethod<string>((productId) => {
        patchState(store, {
          selectedProductId: productId,
        });
      }),
      setProductSeoTags: signalMethod<Product | undefined>((product) => {
        if (!product) return;
        const title = product.name;
        const description = product.description;
        seoManager.updateSeoTags({
          title,
          description,
          image: product.imageUrl,
          type: 'product',
        });
      }),
      addToWishlist: signalMethod<Product>((product: Product) => {
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });
        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success('Product added to wishlist');
      }),
      removeFromWishlist: signalMethod<Product>((product: Product) => {
        patchState(store, {
          wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id),
        });
        toaster.success('Product removed from wishlist');
      }),
      clearWishlist: signalMethod<void>(() => {
        patchState(store, { wishlistItems: [] });
        toaster.success('Wishlist cleared');
      }),
      addToCart: (product: Product, quantity: number = 1) => {
        const existingItemIndex = store
          .cartItems()
          .findIndex((item) => item.product.id === product.id);

        const updatedCartItems = produce(store.cartItems(), (draft) => {
          if (existingItemIndex !== -1) {
            draft[existingItemIndex].quantity += quantity;
            return;
          }
          draft.push({ product, quantity });
        });
        patchState(store, { cartItems: updatedCartItems });
        toaster.success(
          existingItemIndex ? `Updated ${product.name} quantity` : `${product.name} added to cart`,
        );
      },
      setItemQuantity: (params: { productId: string; quantity: number }) => {
        const index = store.cartItems().findIndex((item) => item.product.id === params.productId);
        const updated = produce(store.cartItems(), (draft) => {
          if (index !== -1) {
            draft[index].quantity = params.quantity;
          }
        });
        patchState(store, { cartItems: updated });
        if (index !== -1) {
          toaster.success(`Updated ${store.cartItems()[index].product.name} quantity`);
        }
      },
      addAllWishlistToCart: () => {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          store.wishlistItems().forEach((p) => {
            if (!draft.find((i) => i.product.id === p.id)) {
              draft.push({ product: p, quantity: 1 });
            }
          });
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
      },
      moveToWishlist: (product: Product) => {
        const updatedCartItems = store.cartItems().filter((item) => item.product.id !== product.id);
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((i) => i.id === product.id)) {
            draft.push(product);
          }
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: updatedWishlistItems });
      },
      removeFromCart: (product: Product) => {
        patchState(store, {
          cartItems: store.cartItems().filter((item) => item.product.id !== product.id),
        });
      },
      proceedToCheckout: () => {
        if (!store.user()) {
          matDialog.open(SignInDialog, {
            disableClose: true,
            data: {
              checkout: true,
            },
          });
          return;
        }
        router.navigate(['/checkout']);
      },
      placeOrder: async () => {
        patchState(store, { loading: true });
        const user = store.user();
        if (!user) {
          toaster.error('Please sign in to place an order');
          patchState(store, { loading: false });
          return;
        }
        const order: Order = {
          id: '1',
          userId: user.id,
          items: store.cartItems(),
          total: Math.round(
            store.cartItems().reduce((acc, item) => acc + item.product.price * item.quantity, 0),
          ),
          status: 'success',
        };
        await new Promise((resolve) => setTimeout(resolve, 3000));
        patchState(store, { loading: false, cartItems: [] });
        router.navigate(['/order-success']);
        toaster.success('Order placed successfully');
      },
      signIn: ({ email, password, checkout, dialogId }: SignInParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            password,
            imageUrl:
              'https://plus.unsplash.com/premium_photo-1677158265072-5d15db9e23b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBibHVldG9vdGglMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww',
          },
        });

        matDialog.getDialogById(dialogId)?.close();
        if (checkout) {
          router.navigate(['/checkout']);
        }
      },
      signOut: () => {
        patchState(store, { user: undefined });
      },

      signUp: ({ email, password, name, checkout, dialogId }: SignUpParams) => {
        patchState(store, {
          user: {
            id: '1',
            name,
            email,
            imageUrl:
              'https://plus.unsplash.com/premium_photo-1677158265072-5d15db9e23b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBibHVldG9vdGglMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww',
          },
        });

        matDialog.getDialogById(dialogId)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      showWriteReview: () => {
        patchState(store, { writeReview: true });
      },
      hideWriteReview: () => {
        patchState(store, { writeReview: false });
      },
      addReview: async ({ title, comment, rating }: AddReviewParams) => {
        patchState(store, { loading: true });
        const product = store.products().find((p) => p.id === store.selectedProductId());
        if (!product) {
          toaster.error('Please sign in to add a review');
          patchState(store, { loading: false });
          return;
        }

        const review: UserReview = {
          id: crypto.randomUUID(),
          rating,
          title,
          comment,
          productId: product.id,
          userName: store.user()?.name || '',
          userImageUrl: store.user()?.imageUrl || '',
          reviewDate: new Date(),
        };

        const updatedProducts = produce(store.products(), (draft) => {
          const index = draft.findIndex((p) => p.id === product.id);
          if (index === -1) return;
          draft[index].reviews.push(review);
          draft[index].rating =
            Math.round(
              (draft[index].reviews.reduce((acc, r) => acc + r.rating, 0) /
                draft[index].reviews.length) *
                10,
            ) / 10;
          draft[index].reviewCount = draft[index].reviews.length;
        });

        await new Promise((resolve) => setTimeout(resolve, 3000));
        patchState(store, { products: updatedProducts, loading: false, writeReview: false });
        toaster.success('Review added');
      },
    }),
  ),
);
