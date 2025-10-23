// 当前加载的起始和结束位置
let currentStart = 0;
const postsPerLoad = 20;
let isLoading = false;

// 初始加载帖子
window.addEventListener('DOMContentLoaded', () => {
    loadPosts();
    // 添加滚动事件监听
    window.addEventListener('scroll', handleScroll);
});

// 加载帖子函数
async function loadPosts() {
    if (isLoading) return; // 防止重复请求
    
    isLoading = true;
    const loading = document.getElementById('loading');
    loading.style.display = 'block';
    
    const end = currentStart + postsPerLoad;
    
    try {
        const response = await fetch(`/posts?start=${currentStart}&end=${end}`);
        const data = await response.json();
        
        const container = document.getElementById('posts-container');
        
        // 将新帖子添加到容器中
        data.posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post';
            postElement.innerHTML = `
                <h2>${post.title}</h2>
                <p>${post.content}</p>
            `;
            container.appendChild(postElement);
        });
        
        // 更新起始位置
        currentStart = end;
        
    } catch (error) {
        console.error('加载帖子失败:', error);
    } finally {
        isLoading = false;
        loading.style.display = 'none';
    }
}

// 处理滚动事件
function handleScroll() {
    // 当滚动到页面底部附近时加载更多
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
        loadPosts();
    }
}