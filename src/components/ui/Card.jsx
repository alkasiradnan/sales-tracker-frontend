// export default function Card({ children, className = "" }) {
//   return (
//     <div className={`bg-white shadow-sm border border-gray-200 rounded-xl p-5 ${className}`}>
//       {children}
//     </div>
//   );
// }



export default function Card({ children, className }) {
  return (
    <div className={`bg-light-card dark:bg-dark-card 
    shadow-card dark:shadow-cardDark 
    border border-light-border dark:border-dark-border 
    rounded-xl p-6 ${className}`}>
      {children}
    </div>
  );
}
