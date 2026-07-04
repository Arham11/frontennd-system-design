export interface IChat {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  message: string;
}

function Chat({ chat }: Readonly<{ chat: IChat }>) {
  return (
    <div className="mb-5 flex">
      <div className="mr-5 h-10 w-10 overflow-hidden rounded-full">
        <img src={chat.avatar} alt={chat.fullName} />
      </div>
      <div>
        <span className="font-semibold">{chat.username} </span>
        <span>{chat.message}</span>
      </div>
    </div>
  );
}

export default Chat;
