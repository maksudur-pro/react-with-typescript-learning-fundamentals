const UserList = ({ isLoading, error, data }) => {
  if (isLoading && !error) {
    return <p>Loading....</p>;
  }

  if (error) {
    return <p>Something went wrong</p>;
  }

  return (
    <div className="flex items-center justify-center mt-20">
      <div className="">
        {data.map((item) => (
          <p className="text-start text-2xl" key={item.id}>
            {item.name}
          </p>
        ))}
      </div>
    </div>
  );
};

export default UserList;
