from rest_framework import viewsets
from .models import Article
from .serializers import ArticleSerializer

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all().order_by('-created_at')
    serializer_class = ArticleSerializer
    
    def get_queryset(self):
        # 支持过滤发布状态
        queryset = Article.objects.all()
        status = self.request.query_params.get('status')
        
        if status is not None:
            # 将字符串转换为布尔值
            status_bool = status.lower() == 'true'
            queryset = queryset.filter(status=status_bool)
        
        return queryset.order_by('-created_at')
