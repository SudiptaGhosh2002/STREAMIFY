import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api";
import FriendCard from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const { data: friends, isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  if (isLoading) return null;

  return (
    <div className="p-4 h-full overflow-y-auto w-full">
      <h1 className="text-2xl font-bold mb-4">Friends</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {friends?.map((friend) => (
          <FriendCard key={friend._id} user={friend} />
        ))}
      </div>

      {!isLoading && friends?.length === 0 && <NoFriendsFound />}
    </div>
  );
};
export default FriendsPage;
