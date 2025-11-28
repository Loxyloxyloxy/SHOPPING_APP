import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const ShoppingCart = ({ navigation }: any) => { // รับ navigation มาเผื่อกดปุ่มกลับ
  return (
    <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        className='bg-slate-50'
    >
      {/* --- Header --- */}
      <View className='pt-14 px-6 mb-4'>
         <Text className='text-3xl font-bold text-slate-800'>Shopping Cart</Text>
         <Text className='text-slate-500'>จัดการสินค้าที่คุณเลือก</Text>
      </View>

      {/* --- Empty State Content --- */}
      <View className='flex-1 justify-center items-center px-8 pb-20'>
        
        {/* Icon Circle */}
        <View className='w-40 h-40 bg-white rounded-full justify-center items-center shadow-sm mb-8 border border-slate-100'>
             {/* ใส่ Icon รูปตะกร้า หรือ Emoji แทนได้ */}
             <Text className='text-6xl'>🛒</Text> 
             {/* หรือถ้ามี Image:
             <Image source={require('../assets/empty-cart.png')} className="w-24 h-24" resizeMode="contain" /> 
             */}
        </View>

        {/* Text Details */}
        <Text className='text-2xl font-bold text-slate-800 mb-2 text-center'>
            Your Cart is Empty
        </Text>
        <Text className='text-slate-400 text-center text-base mb-10 leading-6'>
            ดูเหมือนว่าคุณยังไม่ได้เลือกสินค้าเลย {'\n'}
            ลองกลับไปเลือกดูสินค้าที่น่าสนใจกันเถอะ
        </Text>

        {/* Button: Go Shopping */}
        <TouchableOpacity 
            className='bg-blue-600 w-full py-4 rounded-2xl shadow-blue-200 shadow-lg active:bg-blue-700'
            onPress={() => navigation?.goBack()} // ตัวอย่างการกดกลับ
        >
            <Text className='text-white text-center font-bold text-lg'>
                Start Shopping
            </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  )
}

export default ShoppingCart