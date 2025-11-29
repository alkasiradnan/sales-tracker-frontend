// export default function Button({ children, className = "", ...props }) {
//   return (
//     <button
//       {...props}
//       className={
//         "px-4 py-2 rounded-lg bg-brand-primary text-white hover:bg-brand-secondary transition " +
//         className
//       }
//     >
//       {children}
//     </button>
//   );
// }


// export default function Button({ children, className, ...props }) {
//   return (
//     <button
//       {...props}
//       className={`
//         px-4 py-2 rounded-lg font-semibold bg-blue-600 text-white 
//         hover:bg-blue-700 transition 
//         disabled:opacity-50 disabled:cursor-not-allowed
//         ${className}
//       `}
//     >
//       {children}
//     </button>
//   );
// }


export default function Button({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={`
        px-4 py-2 rounded-lg font-medium transition-all ease-smooth
        bg-brand-primary text-white hover:bg-brand-secondary
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
}
