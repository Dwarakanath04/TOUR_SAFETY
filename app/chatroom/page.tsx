"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, Users, MapPin, Clock } from "lucide-react"
import { useState } from "react"

const chatData = {
  paris: [
    {
      id: 1,
      user: "Sarah M.",
      location: "Paris, France",
      message: "Just arrived at the Eiffel Tower! Any good restaurant recommendations nearby?",
      time: "2 min ago",
      initials: "SM",
    },
    {
      id: 2,
      user: "John D.",
      location: "Paris, France",
      message: "Try Le Petit Cler - great French cuisine and reasonable prices!",
      time: "1 min ago",
      initials: "JD",
    },
    {
      id: 3,
      user: "Maria R.",
      location: "Paris, France",
      message: "Watch out for pickpockets near the metro stations. Keep valuables secure!",
      time: "Just now",
      initials: "MR",
    },
  ],
  tokyo: [
    {
      id: 1,
      user: "Yuki T.",
      location: "Tokyo, Japan",
      message: "The cherry blossoms at Ueno Park are absolutely stunning right now!",
      time: "5 min ago",
      initials: "YT",
    },
    {
      id: 2,
      user: "Mike S.",
      location: "Tokyo, Japan",
      message: "Anyone know if I need cash for most places? Or is card widely accepted?",
      time: "3 min ago",
      initials: "MS",
    },
    {
      id: 3,
      user: "Akira H.",
      location: "Tokyo, Japan",
      message: "Cash is still king in many places, especially smaller restaurants. Bring yen!",
      time: "1 min ago",
      initials: "AH",
    },
    {
      id: 4,
      user: "Emily K.",
      location: "Tokyo, Japan",
      message: "Don't miss the Tsukiji Outer Market for breakfast. Amazing sushi!",
      time: "Just now",
      initials: "EK",
    },
  ],
  newyork: [
    {
      id: 1,
      user: "David L.",
      location: "New York, USA",
      message: "Times Square is packed! Best to visit early morning or late night.",
      time: "4 min ago",
      initials: "DL",
    },
    {
      id: 2,
      user: "Lisa W.",
      location: "New York, USA",
      message: "The High Line park is a must-see. Great views and free admission!",
      time: "2 min ago",
      initials: "LW",
    },
    {
      id: 3,
      user: "Carlos M.",
      location: "New York, USA",
      message: "Get a MetroCard for the subway - way cheaper than taxis for getting around.",
      time: "Just now",
      initials: "CM",
    },
  ],
  barcelona: [
    {
      id: 1,
      user: "Anna G.",
      location: "Barcelona, Spain",
      message: "Book your Sagrada Familia tickets in advance! Lines are crazy long.",
      time: "6 min ago",
      initials: "AG",
    },
    {
      id: 2,
      user: "Pedro R.",
      location: "Barcelona, Spain",
      message: "Las Ramblas is beautiful but watch out for scammers and pickpockets.",
      time: "3 min ago",
      initials: "PR",
    },
    {
      id: 3,
      user: "Sophie L.",
      location: "Barcelona, Spain",
      message: "Try the tapas at El Xampanyet in El Born - authentic and delicious!",
      time: "1 min ago",
      initials: "SL",
    },
  ],
  bangkok: [
    {
      id: 1,
      user: "Tom H.",
      location: "Bangkok, Thailand",
      message: "The Grand Palace is incredible but dress modestly - no shorts or sleeveless tops!",
      time: "7 min ago",
      initials: "TH",
    },
    {
      id: 2,
      user: "Nida P.",
      location: "Bangkok, Thailand",
      message: "Use Grab app for taxis - much safer than negotiating with tuk-tuks.",
      time: "4 min ago",
      initials: "NP",
    },
    {
      id: 3,
      user: "James B.",
      location: "Bangkok, Thailand",
      message: "Night markets are amazing! Go to Rot Fai Market for unique finds.",
      time: "2 min ago",
      initials: "JB",
    },
    {
      id: 4,
      user: "Mei L.",
      location: "Bangkok, Thailand",
      message: "Stay hydrated! It's extremely hot and humid here.",
      time: "Just now",
      initials: "ML",
    },
  ],
}

export default function ChatroomPage() {
  const [message, setMessage] = useState("")
  const [activeRoom, setActiveRoom] = useState("paris")
  const [messages, setMessages] = useState(chatData.paris)

  const activeRooms = [
    { name: "Paris, France", users: 234, id: "paris" },
    { name: "Tokyo, Japan", users: 189, id: "tokyo" },
    { name: "New York, USA", users: 456, id: "newyork" },
    { name: "Barcelona, Spain", users: 167, id: "barcelona" },
    { name: "Bangkok, Thailand", users: 203, id: "bangkok" },
  ]

  const handleRoomChange = (roomId: string) => {
    setActiveRoom(roomId)
    setMessages(chatData[roomId as keyof typeof chatData])
  }

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          user: "You",
          location: activeRooms.find((r) => r.id === activeRoom)?.name || "",
          message: message,
          time: "Just now",
          initials: "YO",
        },
      ])
      setMessage("")
    }
  }

  const currentRoom = activeRooms.find((r) => r.id === activeRoom)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">Tourist Chatroom</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Connect with fellow travelers in your area to share tips, experiences, and stay safe together
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Active Rooms Sidebar */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Active Rooms
                </CardTitle>
                <CardDescription>Join a location-based chat</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {activeRooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => handleRoomChange(room.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      activeRoom === room.id ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium text-sm">{room.name}</span>
                      </div>
                    </div>
                    <div className="text-xs mt-1 opacity-80">{room.users} active users</div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Chat Area */}
            <div className="lg:col-span-3">
              <Card className="h-[600px] flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        {currentRoom?.name}
                      </CardTitle>
                      <CardDescription>{currentRoom?.users} travelers online</CardDescription>
                    </div>
                    <Badge variant="secondary" className="gap-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                      Active
                    </Badge>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="flex gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary text-primary-foreground">{msg.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{msg.user}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {msg.location}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-sm bg-muted p-3 rounded-lg">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>

                {/* Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    />
                    <Button onClick={handleSend}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Guidelines */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Community Guidelines</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Be Respectful</h4>
                    <p className="text-xs text-muted-foreground">Treat all travelers with kindness and respect</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Share Safely</h4>
                    <p className="text-xs text-muted-foreground">Don't share personal information or exact locations</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Stay On Topic</h4>
                    <p className="text-xs text-muted-foreground">Focus on travel tips and safety information</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
