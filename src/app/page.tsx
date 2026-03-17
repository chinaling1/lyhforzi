import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container py-16 md:py-24 flex flex-col items-center">
        <div className="flex flex-col items-center text-center max-w-4xl">
          <div className="mb-6 w-48 h-48 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
            <span className="text-6xl">🎭</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            3D虚拟偶像创作平台
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
            上传您的3D模型，创建独特的虚拟偶像，体验沉浸式互动
          </p>
          <div className="flex gap-4">
            <Button size="lg" asChild>
              <Link href="/create">开始创作</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/idols">探索偶像</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-12">核心功能</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>3D模型上传</CardTitle>
              <CardDescription>
                支持多种3D模型格式上传
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>轻松上传GLTF、OBJ、FBX、PMX等格式的3D模型，系统自动优化渲染。</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>实时渲染</CardTitle>
              <CardDescription>
                高质量3D实时渲染引擎
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>基于WebGL的高性能渲染引擎，支持光照、材质、动画效果。</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>互动体验</CardTitle>
              <CardDescription>
                丰富的交互功能
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>支持旋转、缩放、材质更换等多种交互方式，打造沉浸式体验。</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Supported Formats Section */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-12">支持的模型格式</h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            <Badge variant="secondary" className="text-lg px-4 py-2">GLTF/GLB</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">OBJ</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">FBX</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">STL</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">PMX</Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">DAE</Badge>
          </div>
        <p className="text-center text-muted-foreground mt-6 max-w-2xl mx-auto">
          我们支持业界主流的3D模型格式，您可以直接上传现有的模型文件，无需转换。
        </p>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
          <CardContent className="py-12 flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold mb-4">开始创建您的虚拟偶像</h2>
            <p className="text-lg opacity-90 mb-6 max-w-2xl">
              立即上传您的3D模型，开启虚拟偶像创作之旅
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/create" className="text-black">免费开始</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
