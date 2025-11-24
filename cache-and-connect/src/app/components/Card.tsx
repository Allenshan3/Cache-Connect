interface CardProps {
    children: React.ReactNode;
  }
  
  const Card = ({ children}: CardProps) => {
    return (
      <div className={`border border-gray-300 shadow-sm rounded-lg p-4 bg-white`}>
        {children}
      </div>
    );
  };
  
  export default Card;