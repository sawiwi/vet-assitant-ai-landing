const Container = ({ children, className = ""})=> {
  return (
    <div className={`mx-auto w-full scroll-mt-24 ${className}`}>
      {children}
    </div>
  );
}

export default Container;