import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  useWindowDimensions,
  TextInput,
} from "react-native";
import React from "react";
import { items } from "../data/items";

// หากมี icon library (เช่น @expo/vector-icons) ให้ import มาใช้ตรง search และปุ่ม cart ครับ
// import { Ionicons } from "@expo/vector-icons";

const MainPage = ({ navigation }: any) => {
  const { width: windowWidth } = useWindowDimensions();

  // Responsive Logic
  let numColumns = 2;
  let gap = 16; // กำหนดระยะห่างที่แน่นอน
  let paddingHorizontal = 24; // ขอบซ้ายขวา

  if (windowWidth >= 1024) numColumns = 4;
  else if (windowWidth >= 768) numColumns = 3;

  // สูตรคำนวณความกว้าง Card (หน้าจอ - ขอบซ้ายขวา - ช่องว่างรวม) / จำนวนคอลัมน์
  const availableWidth = windowWidth - (paddingHorizontal * 2) - ((numColumns - 1) * gap);
  const cardWidth = availableWidth / numColumns;

  return (
    <ScrollView 
      className="flex-1 bg-slate-50" 
      showsVerticalScrollIndicator={false}
    >
      {/* --- Section 1: Header & Search --- */}
      <View className="bg-white pt-14 pb-6 px-6 rounded-b-[30px] shadow-sm mb-6">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-gray-400 text-xs font-medium uppercase tracking-wider">
              Welcome back
            </Text>
            <Text className="text-2xl font-bold text-slate-800">
              Discover <Text className="text-blue-500">Best</Text> Items
            </Text>
          </View>
          {/* Avatar / Profile Icon */}
          <View className="w-10 h-10 bg-slate-100 rounded-full border border-slate-200" />
        </View>

        {/* Search Input */}
        <View className="flex-row items-center bg-slate-100 rounded-2xl h-12 px-4">
          <Text className="text-gray-400 mr-2">🔍</Text>
          <TextInput 
            placeholder="Search products..." 
            className="flex-1 text-slate-700 h-full"
            placeholderTextColor="#94A3B8"
          />
        </View>
      </View>

      {/* --- Section 2: Product Grid --- */}
      <View className="px-6 pb-10">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-slate-800">New Arrivals</Text>
          <Text className="text-blue-500 text-sm font-semibold">See All</Text>
        </View>

        <View className="flex-row flex-wrap" style={{ gap: gap }}>
          {items.map((p) => (
            <TouchableOpacity
              key={p.id}
              style={{ width: cardWidth }}
              className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100"
              activeOpacity={0.7}
              onPress={() => navigation.navigate("ProductDetail", { item: p })}
            >
              {/* Image Area */}
              <View className="aspect-square w-full bg-slate-50 rounded-xl justify-center items-center mb-3 relative overflow-hidden">
                <Image
                  source={{ uri: p.image }}
                  className="w-[90%] h-[90%]"
                  resizeMode="contain"
                />
                {/* Sale Tag (Optional) */}
                {/* <View className="absolute top-2 left-2 bg-red-50 px-2 py-0.5 rounded text-red-500 text-[10px] font-bold">
                    <Text className="text-red-500 text-[10px] font-bold">Sale</Text>
                </View> */}
              </View>

              {/* Info Area */}
              <View>
                <Text
                  className="text-sm font-semibold text-slate-700 mb-1 leading-5"
                  numberOfLines={2}
                >
                  {p.name}
                </Text>

                <View className="flex-row items-center justify-between mt-2">
                  <View>
                     <Text className="text-[10px] text-gray-400">Price</Text>
                     <Text className="text-lg font-bold text-blue-600">
                       {p.price}
                     </Text>
                  </View>
                  
                  {/* Add to Cart Button (Small) */}
                  <View className="w-8 h-8 bg-blue-50 rounded-full justify-center items-center">
                    <Text className="text-blue-500 text-lg font-bold" style={{marginTop: -2}}>+</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default MainPage;