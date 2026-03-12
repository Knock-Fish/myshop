# nodejs服务端

一个基于 Express + MySQL 的后端 API 服务和 Vue 3 + Element Plus 的前端后台管理系统。该系统实现了购物商城的基本后台管理功能，包括用户管理、商品管理、订单管理等功能模块。

## 目录结构

```
server/
├── .env                    # 环境变量配置
├── app.js                 # Express应用入口
├── config/                # 配置文件
│   └── db.js             # 数据库连接配置
├── controller/            # 控制器层
│   ├── usersController.js # 用户控制器
│   ├── goodsController.js # 商品控制器
│   └── ...
├── model/                 # 数据模型层
│   ├── usersModel.js      # 用户模型
│   ├── goodsModel.js      # 商品模型
│   └── ...
├── router/                # 路由定义
│   ├── usersRouter.js     # 用户路由
│   ├── goodsRouter.js     # 商品路由
│   └── ...
├── middleware/            # 中间件
│   ├── authJWT.js         # JWT认证中间件
│   └── multerFile.js      # 文件上传中间件
├── utils/                 # 工具函数
│   ├── jwt.js             # JWT工具
│   └── ...
├── public/                # 静态资源目录
│   └── uploads/           # 上传文件存储
├── common/                # 通用组件
│   ├── result.js          # 统一响应格式
│   └── ...
└── mall.sql              # 数据库初始化脚本
```

## 环境要求

- Node.js >= 24.x
- npm >= 11.x
- MySQL >= 9.1.0

## 启动步骤

**安装依赖**

```
npm install
```

**数据库配置**

需要先运行目录下的`mall.sql`文件

在项目的`.env`可以配置环境变量

```env
# 服务器地址
SERVER = 'http://localhost:3000'

# token密钥
SECRET_KEY = 'ihweuifi2h3iri3o2hr23983298rh32rh2398h3ri23nri2n3irn'

# 数据库配置
HOST = '127.0.0.1'  # 主机
USER = 'root'   # 用户名
PASSWORD = ''   # 密码
PORT = 3306     # 端口号
DATABASE = 'mall'   # 数据库名
CONNECTIMEOUT = 5000    # 连接超时
MULTIPLESTATEMENTS = true   # 支持执行多条 sql 语句
```

**启动服务**

使用命令运行app.js入口文件

```cmd
node app.js
```

# Vue3前端

## 目录结构

```
mall/
├── src/
│   ├── api/              # API接口封装
│   │   ├── usersApi.js   # 用户相关API
│   │   ├── goodsApi.js   # 商品相关API
│   │   └── ...
│   ├── assets/           # 静态资源
│   │   ├── styles/       # 样式文件
│   │   ├── svg/          # SVG图标
│   │   └── imgs/         # 图片资源
│   ├── components/       # 公共组件
│   │   ├── header/       # 头部组件
│   │   ├── menu/         # 菜单组件
│   │   ├── upload/       # 上传组件
│   │   └── section/      # 搜索组件
│   ├── router/           # 路由配置
│   ├── stores/           # 状态管理
│   ├── utils/            # 工具函数
│   ├── views/            # 页面组件
│   │   ├── login/        # 登录页面
│   │   ├── users/        # 用户管理
│   │   ├── goods/        # 商品管理
│   │   └── ...
│   ├── layout/           # 布局组件
│   └── main.js           # 应用入口
├── public/               # 公共资源
└── vite.config.js       # Vite配置
```

## 安装依赖

```
npm install
```

## 启动项目

```
npm run dev
```

# 运行页面

![](https://github.com/Knock-Fish/myshop/blob/master/images/1.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/2.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/3.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/4.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/5.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/6.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/7.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/8.png?raw=true)

![](https://github.com/Knock-Fish/myshop/blob/master/images/9.png?raw=true)
