import useUserData from "../hooks/useUserData";
import UserList from "./UserList";

const UsersContainer = () => {
  const { isLoading, error, data } = useUserData();

  return <UserList data={data} error={error} isLoading={isLoading} />;
};

export default UsersContainer;
