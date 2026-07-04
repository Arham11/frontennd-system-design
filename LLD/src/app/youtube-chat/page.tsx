"use client";

import { useEffect, useState } from "react";
import Chat, { IChat } from "./Chat";

interface IData {
  chat: IChat[];
}

const data: IData = {
  chat: [
    {
      id: crypto.randomUUID(),
      username: "emmac",
      fullName: "Emma Wilson",
      avatar: "https://i.pravatar.cc/40?img=1",
      message: "This is some awesome thinking! 🔥",
    },
    {
      id: crypto.randomUUID(),
      username: "liam_dev",
      fullName: "Liam Carter",
      avatar: "https://i.pravatar.cc/40?img=2",
      message: "First! Loving the stream 🎉",
    },
    {
      id: crypto.randomUUID(),
      username: "sofia.k",
      fullName: "Sofia Kim",
      avatar: "https://i.pravatar.cc/40?img=3",
      message: "Can you explain that part again?",
    },
    {
      id: crypto.randomUUID(),
      username: "noah_r",
      fullName: "Noah Reyes",
      avatar: "https://i.pravatar.cc/40?img=4",
      message: "Greetings from India 🇮🇳",
    },
    {
      id: crypto.randomUUID(),
      username: "ava_w",
      fullName: "Ava Wright",
      avatar: "https://i.pravatar.cc/40?img=5",
      message: "This helped me so much, thank you!",
    },
    {
      id: crypto.randomUUID(),
      username: "mateo99",
      fullName: "Mateo Silva",
      avatar: "https://i.pravatar.cc/40?img=6",
      message: "LOL that was a great point 😂",
    },
    {
      id: crypto.randomUUID(),
      username: "isabella_m",
      fullName: "Isabella Moore",
      avatar: "https://i.pravatar.cc/40?img=7",
      message: "Wait, that blew my mind 🤯",
    },
    {
      id: crypto.randomUUID(),
      username: "james_t",
      fullName: "James Taylor",
      avatar: "https://i.pravatar.cc/40?img=8",
      message: "Been waiting for this stream all week!",
    },
    {
      id: crypto.randomUUID(),
      username: "mia.c",
      fullName: "Mia Chen",
      avatar: "https://i.pravatar.cc/40?img=9",
      message: "Could you share the source code? 🙏",
    },
    {
      id: crypto.randomUUID(),
      username: "ben_h",
      fullName: "Ben Harris",
      avatar: "https://i.pravatar.cc/40?img=10",
      message: "Great explanation, super clear 👏",
    },
    {
      id: crypto.randomUUID(),
      username: "charlotte_l",
      fullName: "Charlotte Lopez",
      avatar: "https://i.pravatar.cc/40?img=11",
      message: "Hello everyone from Spain 🇪🇸",
    },
    {
      id: crypto.randomUUID(),
      username: "alex99",
      fullName: "Alex Kumar",
      avatar: "https://i.pravatar.cc/40?img=12",
      message: "This is exactly what I needed today!",
    },
    {
      id: crypto.randomUUID(),
      username: "grace_w",
      fullName: "Grace Walker",
      avatar: "https://i.pravatar.cc/40?img=13",
      message: "Can you do a video on hooks next?",
    },
    {
      id: crypto.randomUUID(),
      username: "danny_r",
      fullName: "Danny Rivera",
      avatar: "https://i.pravatar.cc/40?img=14",
      message: "🔥🔥🔥 fire content",
    },
    {
      id: crypto.randomUUID(),
      username: "olivia.p",
      fullName: "Olivia Parker",
      avatar: "https://i.pravatar.cc/40?img=15",
      message: "Subscribed! Loving these deep dives.",
    },
    {
      id: crypto.randomUUID(),
      username: "will_s",
      fullName: "Will Scott",
      avatar: "https://i.pravatar.cc/40?img=16",
      message: "How does this scale with large data?",
    },
    {
      id: crypto.randomUUID(),
      username: "sophia_n",
      fullName: "Sophia Nguyen",
      avatar: "https://i.pravatar.cc/40?img=17",
      message: "Thanks for keeping it beginner friendly!",
    },
    {
      id: crypto.randomUUID(),
      username: "ryan_b",
      fullName: "Ryan Brooks",
      avatar: "https://i.pravatar.cc/40?img=18",
      message: "Second time watching this, still gold 🥇",
    },
    {
      id: crypto.randomUUID(),
      username: "lucy_f",
      fullName: "Lucy Foster",
      avatar: "https://i.pravatar.cc/40?img=19",
      message: "Greetings from Australia 🇦🇺",
    },
    {
      id: crypto.randomUUID(),
      username: "ethan_g",
      fullName: "Ethan Green",
      avatar: "https://i.pravatar.cc/40?img=20",
      message: "That refactor was so clean 😍",
    },
  ],
};

const LIMIT = 10;

function Page() {
  const [chats, setChats] = useState<IChat[]>([]);
  const fetchData = () => {
    const randomChat = data.chat[Math.floor(Math.random() * data.chat.length)];

    setChats((chats) => {
      const newMessageList = [
        { ...randomChat, id: crypto.randomUUID() },
        ...chats,
      ];
      return newMessageList.splice(0, LIMIT);
    });

    console.log("heelloo");
  };

  useEffect(() => {
    const fetDataPolling = setInterval(fetchData, 1000);

    return () => {
      clearInterval(fetDataPolling);
    };
  }, []);

  return (
    <div className="flex">
      <iframe
        className="rounded-xl border border-gray-400"
        width="100%"
        height="600"
        src="https://www.youtube.com/embed/xeXV1KoX034?si=jbtRm4SrcfZyIpFX"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
      <div className="ml-6 flex h-150 w-100 shrink-0 flex-col-reverse overflow-y-auto rounded-xl border border-gray-400 p-5">
        {chats.map((chatItem: IChat, index) => (
          <Chat key={index} chat={chatItem} />
        ))}
      </div>
    </div>
  );
}

export default Page;
