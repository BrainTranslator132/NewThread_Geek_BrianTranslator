1. 更新npm[node 和 npm 如何进行版本升级 - 阿东123 - 博客园](https://www.cnblogs.com/huandong963/p/18131606)

   > [n模块 - 搜索](https://cn.bing.com/search?q=n模块&FORM=SUPEDD&ucpdpc=UCPD&adppc=EdgeStart&PC=U531)
   >
   > > 更新node.js同步升级npm
   > >
   > > NVM[Windows环境安装NVM高效管理多个Node.js版本（NVM的完整安装流程、NVM相关配置、NVM的常用命令、使用NVM时可能遇到的问题、NVM管理多个Node.js版本的原理）-CSDN博客](https://blog.csdn.net/m0_62128476/article/details/147378717)
   > >
   > > geek uninstaller[Geek Uninstaller - the best FREE uninstaller](https://geekuninstaller.com/)

2. 配置vs code的mIngw pcl和free download manager均禁止

   [MinGW-w64 - for 32 and 64 bit Windows - Browse /Toolchains targetting Win64/Personal Builds/mingw-builds/8.1.0/threads-posix/seh at SourceForge.net](https://sourceforge.net/projects/mingw-w64/files/Toolchains targetting Win64/Personal Builds/mingw-builds/8.1.0/threads-posix/seh/)

   [                         x86_64-8.1.0-release-posix-seh-rt_v6-rev0.7z](https://sourceforge.net/projects/mingw-w64/files/Toolchains targetting Win64/Personal Builds/mingw-builds/8.1.0/threads-posix/seh/x86_64-8.1.0-release-posix-seh-rt_v6-rev0.7z/download)[                         x86_64-8.1.0-release-posix-seh-rt_v6-rev0.7z](https://sourceforge.net/projects/mingw-w64/files/Toolchains targetting Win64/Personal Builds/mingw-builds/8.1.0/threads-posix/seh/x86_64-8.1.0-release-posix-seh-rt_v6-rev0.7z/download)

3. 系统用户名中带空格导致路径解析出现错误（有空格时解析前名后参）

   1. 用资源管理器（explorer）解析，自动忽略空格

   2. win+r：套两层引号，避免传给explorer.exe时脱一层双引号

   3. cmd终端：“explorer 路径"

      > 注：相对路径如explorer "%LocalAppData%\Programs"也需要带引号

​	注：系统名修改风险很大，系统运行依赖，，注册表修改走钢丝，旧路径残留，最保险重装

  > 参考:
  >
> > 一、 空格不能改吗？
> >
> > 技术上能改，但我强烈建议你：千万不要去改！
> >
> > 原因如下：
> >
> > 1. 改 Windows 用户名文件夹极其危险：你的整个系统配置、很多软件的缓存、环境变量全都绑定在这个 Zhang CY 路径上。如果你强行去 C 盘把文件夹名字改成 ZhangCY，大概率会导致系统崩溃、软件无法打开、桌面文件丢失。
> > 2. 改注册表难度极高：要安全改用户名，需要去注册表里修改底层键值（ProfileList），稍微错一步就进不去系统了。为了一个右键菜单，冒这么大风险绝对不值得。
> > 3. 即使改，也很难彻底：系统里成百上千个地方还残留着带空格的旧路径，日后可能会引发各种玄学 bug。
> >
> > 如果实在受不了，唯一的正规解决办法是：新建一个本地账户（名字叫 ZhangCY，不带空格），然后登录新账户重新配置环境。但这等于要重新搭建一遍电脑环境，太折腾了。

4. 环境变量+注册表修改（因仍时间关系待研究）

    [修复右键code.reg](C:\Users\Zhang CY\Desktop\修复右键code.reg) 

