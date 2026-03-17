import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Heart, Share2, Users } from "lucide-react";

export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      author: "星野梦",
      content: "大家好！今天录制了一首新歌，很快就会发布，敬请期待！",
      timestamp: "2小时前",
      likes: 1240,
      comments: 89,
      avatar: "🎤",
      verified: true
    },
    {
      id: 2,
      author: "樱花小雪",
      content: "刚刚完成了今天的直播，感谢所有观看的小伙伴们！明天同一时间不见不散～",
      timestamp: "4小时前",
      likes: 856,
      comments: 42,
      avatar: "🎮",
      verified: true
    },
    {
      id: 3,
      author: "月见团子",
      content: "分享一张最新的画作，希望大家喜欢！创作过程的视频稍后会在频道发布。",
      timestamp: "6小时前",
      likes: 2103,
      comments: 156,
      avatar: "🎨",
      verified: true
    },
    {
      id: 4,
      author: "虚拟爱好者",
      content: "星野梦的新歌预告太棒了！已经迫不及待想听了！",
      timestamp: "1小时前",
      likes: 24,
      comments: 5,
      avatar: "👤",
      verified: false
    }
  ];

  const communities = [
    {
      name: "星野梦粉丝团",
      members: 45230,
      online: 1240,
      description: "星野梦的官方粉丝社区"
    },
    {
      name: "樱花小雪游戏厅",
      members: 32150,
      online: 890,
      description: "一起玩游戏，一起快乐"
    },
    {
      name: "月见团子艺术社",
      members: 28760,
      online: 650,
      description: "分享绘画技巧和作品"
    }
  ];

  return (
    <div className="container py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">虚拟偶像社区</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          与全球粉丝一起讨论您喜爱的虚拟偶像，分享体验和创意
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 社区列表侧边栏 */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                热门社区
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {communities.map((community, index) => (
                <div key={index} className="border-b pb-4 last:border-0 last:pb-0">
                  <h3 className="font-semibold">{community.name}</h3>
                  <p className="text-sm text-muted-foreground">{community.description}</p>
                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{community.members.toLocaleString()} 成员</span>
                    <span>{community.online} 在线</span>
                  </div>
                  <Button className="w-full mt-2" size="sm">加入</Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>创建帖子</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea 
                className="w-full p-3 border rounded-md min-h-[100px] mb-3" 
                placeholder="分享您的想法...">
              </textarea>
              <Button className="w-full">发布</Button>
            </CardContent>
          </Card>
        </div>

        {/* 动态流 */}
        <div className="lg:col-span-3 space-y-6">
          {posts.map((post) => (
            <Card key={post.id}>
              <CardHeader className="flex flex-row items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white">
                  <span className="text-xl">{post.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{post.author}</h3>
                    {post.verified && (
                      <Badge variant="secondary" className="h-5 w-5 p-0">
                        ✓
                      </Badge>
                    )}
                    <span className="text-sm text-muted-foreground">{post.timestamp}</span>
                  </div>
                  <p className="mt-1 text-muted-foreground">{post.content}</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-6 text-sm text-muted-foreground">
                  <button className="flex items-center gap-1 hover:text-primary">
                    <Heart className="h-4 w-4" />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1 hover:text-primary">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-1 hover:text-primary">
                    <Share2 className="h-4 w-4" />
                    分享
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}