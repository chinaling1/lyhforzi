"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Eye, Download, Trash2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

export default function CreatePage() {
  const [models, setModels] = useState<any[]>([]);
  const [selectedModel, setSelectedModel] = useState<any>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 检查文件类型是否为3D模型格式
      const validTypes = ['model/gltf-binary', 'model/gltf+json', 'model/obj', 'model/fbx', 'model/stl', 'application/octet-stream'];
      const validExtensions = ['.gltf', '.glb', '.obj', '.fbx', '.stl', '.pmx'];
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      
      if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension)) {
        alert('请选择有效的3D模型文件 (GLTF, GLB, OBJ, FBX, STL, PMX)');
        return;
      }

      // 模拟上传过程
      setUploadProgress(0);
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev === null) return 0;
          const newProgress = prev + 20;
          if (newProgress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setUploadProgress(null);
              // 添加新模型到列表
              const newModel = {
                id: Date.now(),
                name: file.name,
                size: file.size,
                uploadDate: new Date().toISOString(),
                status: 'ready',
                format: fileExtension.toUpperCase()
              };
              setModels(prev => [newModel, ...prev]);
              setSelectedModel(newModel);
            }, 500);
            return 100;
          }
          return newProgress;
        });
      }, 300);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const deleteModel = (id: number) => {
    setModels(prev => prev.filter(model => model.id !== id));
    if (selectedModel && selectedModel.id === id) {
      setSelectedModel(models.find(model => model.id !== id) || null);
    }
  };

  return (
    <div className="container py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">3D模型创作空间</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          上传、管理和展示您的3D虚拟偶像模型
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 模型库侧边栏 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>我的模型</span>
                <Badge variant="secondary">{models.length}</Badge>
              </CardTitle>
              <CardDescription>
                管理您上传的所有3D模型
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".gltf,.glb,.obj,.fbx,.stl,.pmx"
                  className="hidden"
                />
                <Button className="w-full" onClick={triggerFileSelect}>
                  <Upload className="mr-2 h-4 w-4" />
                  上传模型
                </Button>

                {uploadProgress !== null && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>上传中...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="mt-4 max-h-96 overflow-y-auto pr-2">
                  {models.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      暂无模型，请上传您的第一个3D模型
                    </p>
                  ) : (
                    models.map((model) => (
                      <div 
                        key={model.id}
                        className={`p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedModel?.id === model.id 
                            ? 'bg-primary/10 border border-primary' 
                            : 'hover:bg-muted'
                        }`}
                        onClick={() => setSelectedModel(model)}
                      >
                        <div className="flex justify-between items-start">
                          <div className="truncate">
                            <p className="font-medium truncate">{model.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(model.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteModel(model.id);
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(model.uploadDate).toLocaleDateString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 3D预览区域 */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>3D模型预览</CardTitle>
              <CardDescription>
                {selectedModel 
                  ? `预览模型: ${selectedModel.name}` 
                  : '请选择一个模型进行预览'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-indigo-900 to-purple-900 rounded-lg overflow-hidden flex items-center justify-center relative">
                {selectedModel ? (
                  <div className="text-center">
                    <div className="text-8xl mb-4">🎭</div>
                    <p className="text-white text-xl">3D模型预览</p>
                    <p className="text-gray-300 mt-2">{selectedModel.name}</p>
                    
                    {/* 模型控制按钮 */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 flex-wrap justify-center">
                      <Button size="sm" variant="secondary">
                        <RotateCcw className="h-4 w-4 mr-1" />
                        旋转
                      </Button>
                      <Button size="sm" variant="secondary">
                        <ZoomIn className="h-4 w-4 mr-1" />
                        放大
                      </Button>
                      <Button size="sm" variant="secondary">
                        <ZoomOut className="h-4 w-4 mr-1" />
                        缩小
                      </Button>
                      <Button size="sm" variant="secondary">
                        更换材质
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-8xl mb-4">📁</div>
                    <p className="text-white text-xl">暂无选中模型</p>
                    <p className="text-gray-300 mt-2">请从左侧列表选择一个模型进行预览</p>
                  </div>
                )}
              </div>
              
              {/* 模型操作按钮 */}
              {selectedModel && (
                <div className="flex gap-3 mt-4">
                  <Button>
                    <Eye className="mr-2 h-4 w-4" />
                    预览
                  </Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    下载
                  </Button>
                  <Button variant="outline">
                    分享
                  </Button>
                  <Button variant="outline">
                    编辑
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* 模型详情 */}
          {selectedModel && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>模型详情</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm">文件名</h4>
                    <p className="text-muted-foreground">{selectedModel.name}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">文件大小</h4>
                    <p className="text-muted-foreground">{(selectedModel.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">上传时间</h4>
                    <p className="text-muted-foreground">
                      {new Date(selectedModel.uploadDate).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">格式</h4>
                    <Badge variant="secondary">{selectedModel.format}</Badge>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">状态</h4>
                    <Badge variant="secondary">{selectedModel.status}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}