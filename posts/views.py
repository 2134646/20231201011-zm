from django.shortcuts import render
from django.http import JsonResponse
import time

# Create your views here.
def index(request):
    return render(request, 'index.html')

def posts(request):
    # 添加1秒延迟
    time.sleep(1)
    
    # 获取start和end参数
    start = int(request.GET.get('start', 0))
    end = int(request.GET.get('end', 20))
    
    # 生成模拟帖子数据
    posts_list = []
    for i in range(start, end):
        posts_list.append({
            'id': i + 1,
            'title': f'Post {i + 1}',
            'content': f'This is the content of post {i + 1}. ' + 
                      'It contains some sample text to demonstrate the infinite scrolling feature.'
        })
    
    return JsonResponse({'posts': posts_list})
