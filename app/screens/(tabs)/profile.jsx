// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Switch,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useEffect, useState } from "react";
// import { StatusBar } from "expo-status-bar";
// import { useRouter } from "expo-router";

// import { auth, db } from "../../../firebase.config";
// import { doc, getDoc } from "firebase/firestore";


// export default function ProfileScreen() {
//   const router = useRouter();

//   const [notifications, setNotifications] = useState(true);
//   const [darkMode, setDarkMode] = useState(false);
//   const [userData, setUserData] = useState(null);

//   useEffect(() => {
//     const fetchUserProfile = async () => {
//       const user = auth.currentUser;

//       if (!user) {
//         router.replace("screens/login");
//         return;
//       }

//       try {
//         const docRef = doc(db, "users", user.uid);
//         const docSnap = await getDoc(docRef);

//         if (docSnap.exists()) {
//           setUserData({
//             email: user.email,
//             ...docSnap.data(),
//           });
//         }
//       } catch (error) {
//         console.log("Error fetching profile:", error);
//       }
//     };

//     fetchUserProfile();
//   }, []);

//   const handleLogout = async () => {
//     await auth.signOut();
//     router.replace("screens/login");
//   };

//   if (!userData) {
//     return (
//       <SafeAreaView style={styles.safeArea}>
//         <Text style={{ color: "#FFF", textAlign: "center", marginTop: 50 }}>
//           Loading profile...
//         </Text>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar style="light" />

//       <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>My Profile</Text>
//         </View>

//         {/* Profile Card */}
//         <View style={styles.profileCard}>
//           <View style={styles.profileHeader}>
//             <View style={styles.profileImage}>
//               <MaterialCommunityIcons name="account" size={50} color="#FFF" />
//             </View>
//             <View style={styles.profileInfo}>
//               <Text style={styles.userName}>{userData.name}</Text>
//               <Text style={styles.userEmail}>{userData.email}</Text>
//             </View>
//           </View>

//           {/* Health Stats */}
//           <View style={styles.healthStats}>
//             <View style={styles.healthStat}>
//               <Text style={styles.statValue}>{userData.bloodType}</Text>
//               <Text style={styles.statLabel}>Blood Type</Text>
//             </View>
//             <View style={styles.healthStat}>
//               <Text style={styles.statValue}>{userData.age}</Text>
//               <Text style={styles.statLabel}>Age</Text>
//             </View>
//             <View style={styles.healthStat}>
//               <Text style={styles.statValue}>{userData.weight}</Text>
//               <Text style={styles.statLabel}>Weight</Text>
//             </View>
//           </View>
//         </View>

//         {/* Logout */}
//         <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//           <MaterialCommunityIcons name="logout" size={22} color="#FF5252" />
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }


// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#0D47A1",
//   },
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F7FA",
//   },
//   header: {
//     backgroundColor: "#0D47A1",
//     padding: 20,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   headerTitle: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: "#FFF",
//   },
//   settingsButton: {
//     padding: 10,
//     backgroundColor: "rgba(255, 255, 255, 0.2)",
//     borderRadius: 15,
//   },
//   profileCard: {
//     backgroundColor: "#FFF",
//     marginHorizontal: 20,
//     marginTop: -30,
//     borderRadius: 20,
//     padding: 20,
//     elevation: 5,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//   },
//   profileHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   profileImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: "#00BCD4",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   profileInfo: {
//     marginLeft: 15,
//     flex: 1,
//   },
//   userName: {
//     fontSize: 22,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   userEmail: {
//     fontSize: 14,
//     color: "#666",
//     marginTop: 2,
//   },
//   editProfileButton: {
//     marginTop: 10,
//     alignSelf: "flex-start",
//   },
//   editProfileText: {
//     color: "#00BCD4",
//     fontWeight: "600",
//     fontSize: 14,
//   },
//   healthStats: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     borderTopWidth: 1,
//     borderTopColor: "#F0F0F0",
//     paddingTop: 20,
//   },
//   healthStat: {
//     alignItems: "center",
//     flex: 1,
//   },
//   statValue: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//     marginTop: 5,
//   },
//   statLabel: {
//     fontSize: 12,
//     color: "#666",
//     marginTop: 2,
//   },
//   menuSection: {
//     backgroundColor: "#FFF",
//     marginHorizontal: 20,
//     marginTop: 20,
//     borderRadius: 15,
//     paddingVertical: 10,
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#F5F5F5",
//   },
//   menuIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 15,
//   },
//   menuTitle: {
//     flex: 1,
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   settingsSection: {
//     backgroundColor: "#FFF",
//     marginHorizontal: 20,
//     marginTop: 20,
//     borderRadius: 15,
//     paddingVertical: 10,
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   settingsTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#0D47A1",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#F5F5F5",
//   },
//   settingItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#F5F5F5",
//   },
//   settingInfo: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   settingText: {
//     fontSize: 16,
//     color: "#333",
//     marginLeft: 15,
//   },
//   emergencyContact: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#0D47A1",
//     marginHorizontal: 20,
//     marginTop: 20,
//     borderRadius: 15,
//     padding: 20,
//   },
//   emergencyInfo: {
//     flex: 1,
//     marginLeft: 15,
//   },
//   emergencyTitle: {
//     fontSize: 16,
//     color: "#FFF",
//     fontWeight: "500",
//   },
//   emergencyNumber: {
//     fontSize: 24,
//     color: "#00BCD4",
//     fontWeight: "bold",
//     marginTop: 5,
//   },
//   callButton: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: "#FFF",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 5,
//   },
//   logoutButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#FFF",
//     marginHorizontal: 20,
//     marginVertical: 25,
//     paddingVertical: 15,
//     borderRadius: 15,
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//   },
//   logoutText: {
//     fontSize: 16,
//     color: "#FF5252",
//     fontWeight: "600",
//     marginLeft: 10,
//   },
// });

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function ComingSoonScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar style="light" />

      <View style={styles.container}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons
            name="rocket-launch"
            size={70}
            color="#00BCD4"
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>Coming Soon</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          We are working hard to bring this feature to you.
        </Text>

        {/* Highlight Card */}
        <View style={styles.card}>
          <MaterialCommunityIcons
            name="medical-bag"
            size={28}
            color="#0D47A1"
          />
          <Text style={styles.cardText}>
            AI-powered health features will be available very soon.
          </Text>
        </View>

        {/* Extra Info */}
        <Text style={styles.infoText}>
          Smart diagnosis, treatment recommendations,
          and bilingual AI support are on the way.
        </Text>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation?.goBack()}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0D47A1",
  },

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#E3F2FD",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  cardText: {
    fontSize: 15,
    color: "#1E293B",
    marginLeft: 12,
    flex: 1,
  },

  infoText: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 20,
  },

  button: {
    backgroundColor: "#00BCD4",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },

  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});


