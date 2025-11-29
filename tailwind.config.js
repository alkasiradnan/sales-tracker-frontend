// export default {
//   darkMode: "class",
//   theme: {
//     extend: {
//       colors: {
//         brand: {
//           primary: "#2563EB",
//           secondary: "#1E40AF",
//         },
//       },
//     },
//   },
// };


export default {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2563EB",   // Medical blue
          secondary: "#1E40AF", // Deep blue
          teal: "#14B8A6",      // Healthcare accent
          indigo: "#6366F1",    // Premium tone
        },
         bgsoft: "#F8FAFC",       // Soft health background

        // light mode foundation
        light: {
          bg: "#F8FAFC",     // gray-50
          card: "#FFFFFF",
          border: "#E2E8F0", // gray-300
          text: "#1E293B"    // gray-800
        },

        // dark mode foundation
        dark: {
          bg: "#0F172A",     // slate-900
          card: "#1E293B",   // slate-800
          border: "#334155", // slate-700
          text: "#F1F5F9"    // slate-100
        }
      },

      borderRadius: {
        xl: "16px",
        lg: "12px",
        md: "8px"
      },

      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.06)",
        cardDark: "0 4px 14px rgba(0,0,0,0.45)"
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)"
      }
    }
  }
};
