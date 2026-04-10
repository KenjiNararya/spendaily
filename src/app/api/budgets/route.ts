import { NextResponse } from "next/server";

export async function GET() {
  // Data ini yang akan diambil oleh halaman Budgets kamu
  const budgetsData = {
    totalAllocated: 4250.60,
    totalSpent: 1108.40,
    categories: [
      { 
        id: 1, 
        title: "Groceries", 
        spent: 124.50, 
        limit: 500, 
        icon: "shopping_bag", 
        color: "bg-[#a5d8ff]", 
        barColor: "bg-[#34698c]" 
      },
      { 
        id: 2, 
        title: "Food & Cafe", 
        spent: 340.25, 
        limit: 400, 
        icon: "restaurant", 
        color: "bg-[#fdb5cc]", 
        barColor: "bg-[#8d5367]" 
      },
      { 
        id: 3, 
        title: "Hot Wheels Premium", 
        spent: 130000, 
        limit: 500000, 
        icon: "directions_car", 
        color: "bg-[#fef3c7]", 
        barColor: "bg-[#d97706]" 
      }
    ]
  };

  return NextResponse.json(budgetsData);
}