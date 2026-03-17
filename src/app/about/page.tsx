import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">关于 VirtuaIdol</h1>
        <p className="text-lg text-muted-foreground">
          我们致力于创造最沉浸式的虚拟偶像体验
        </p>
      </div>

      <div className="space-y-12">
        <section className="text-center">
          <h2 className="text-2xl font-bold mb-4">什么是虚拟偶像？</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            虚拟偶像是通过计算机图形技术创建的数字化身，拥有独特的人格和才艺。
            他们通过直播、音乐、视频等形式与粉丝互动，创造出前所未有的娱乐体验。
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>3D技术</CardTitle>
              <CardDescription>最先进的3D渲染技术</CardDescription>
            </CardHeader>
            <CardContent>
              <p>我们使用最新的3D建模和实时渲染技术，为虚拟偶像提供逼真的外观和流畅的动作。</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>实时互动</CardTitle>
              <CardDescription>即时响应粉丝互动</CardDescription>
            </CardHeader>
            <CardContent>
              <p>通过语音识别和AI技术，虚拟偶像可以实时回应粉丝的评论和问题。</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>多平台支持</CardTitle>
              <CardDescription>随时随地观看</CardDescription>
            </CardHeader>
            <CardContent>
              <p>无论是在PC、手机还是VR设备上，您都可以享受最佳的观看体验。</p>
            </CardContent>
          </Card>
        </section>

        <section className="bg-muted rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">我们的使命</h2>
          <p className="text-lg text-center max-w-2xl mx-auto">
            通过创新的技术和富有创意的内容，连接虚拟与现实，
            为用户提供前所未有的娱乐体验，同时为虚拟偶像创作者提供强大的工具和支持。
          </p>
        </section>

        <section className="text-center">
          <h2 className="text-2xl font-bold mb-6">准备好开始旅程了吗？</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/idols">探索偶像</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/stream">观看直播</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}