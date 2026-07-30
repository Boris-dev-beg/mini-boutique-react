const LoadingCard = () => {
  return (
    <div className="flex flex-col gap-3 items-center justify-center w-full h-full">
      <div className="animate-spin border-2 border-dashed border-primary-light size-10 rounded-full"></div>
      <h2 className="font-bold text-xl">Loading...</h2>
    </div>
  );
};

export default LoadingCard;
