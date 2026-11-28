// 命令库与页面逻辑分开维护；每条命令包含输入内容、主题、难度和中文说明。
window.LINUX_LESSONS = [
      {
        title: "终端入门", description: "认识终端、查看当前位置，并学习如何清理屏幕。", level: "入门", defaultDifficulty: "simple",
        commands: [
          { command: "pwd", topic: "查看位置", explanation: "<code>pwd</code> 是 print working directory 的缩写，用来显示当前所在目录的完整路径。" },
          { command: "whoami", topic: "查看用户", explanation: "<code>whoami</code> 显示当前登录的用户名，帮助你确认正在使用哪个账户。" },
          { command: "clear", topic: "清理屏幕", explanation: "<code>clear</code> 清除终端里显示的内容，让屏幕变整洁；它不会删除文件。" },
          { command: "date", topic: "查看时间", explanation: "<code>date</code> 显示系统当前的日期和时间。" },
          { command: "history", topic: "查看历史", explanation: "<code>history</code> 显示当前 shell 保存的命令历史，方便回顾之前输入过的内容。" },
          { command: "man ls", topic: "查看帮助", difficulty: "general", explanation: "<code>man</code> 打开命令手册；<code>man ls</code> 查看 <code>ls</code> 的完整说明。按 <code>q</code> 退出。" },
          { command: "echo hello", topic: "输出文字", explanation: "<code>echo</code> 在终端打印文字；这里会显示 <code>hello</code>。" }
        ]
      },
      {
        title: "查看文件", description: "练习列出目录内容、查看文件信息和阅读文本。", level: "基础", defaultDifficulty: "simple",
        commands: [
          { command: "ls", topic: "列出文件", explanation: "<code>ls</code> 列出当前目录里的文件和文件夹。" },
          { command: "ls -lah", topic: "常用参数", difficulty: "general", explanation: "<code>-l</code> 详细列表；<code>-a</code> 包含隐藏文件；<code>-h</code> 用易读的 KB、MB 显示文件大小。" },
          { command: "cat notes.txt", topic: "读取文件", explanation: "<code>cat</code> 把文件内容显示在终端；这里读取名为 <code>notes.txt</code> 的文件。" },
          { command: "head -n 5 notes.txt", topic: "查看开头", difficulty: "general", explanation: "<code>head</code> 查看文件开头；<code>-n 5</code> 表示只显示前 5 行。" },
          { command: "less notes.txt", topic: "分页阅读", explanation: "<code>less</code> 可以分页查看长文件。按 <code>q</code> 退出查看。" },
          { command: "tail -n 10 app.log", topic: "查看末尾", difficulty: "general", explanation: "<code>tail</code> 查看文件末尾；<code>-n 10</code> 表示显示最后 10 行。" },
          { command: "wc -l notes.txt", topic: "统计行数", difficulty: "general", explanation: "<code>wc</code> 统计文本数量；<code>-l</code> 表示只统计行数。" },
          { command: "stat notes.txt", topic: "查看文件属性", difficulty: "general", explanation: "<code>stat</code> 显示文件大小、权限和最近修改时间等详细属性。" }
        ]
      },
      {
        title: "目录导航", description: "熟悉进入目录、返回上级和使用路径。", level: "基础", defaultDifficulty: "simple",
        commands: [
          { command: "cd Documents", topic: "进入目录", explanation: "<code>cd</code> 是 change directory，进入名为 <code>Documents</code> 的子目录。" },
          { command: "cd ..", topic: "返回上级", explanation: "<code>..</code> 表示上一级目录，所以 <code>cd ..</code> 会返回上一层。" },
          { command: "cd ~", topic: "回到家目录", explanation: "<code>~</code> 代表当前用户的家目录；<code>cd ~</code> 会回到那里。" },
          { command: "mkdir -p projects/demo", topic: "创建目录", difficulty: "general", explanation: "<code>mkdir</code> 创建目录；<code>-p</code> 会一并创建缺少的父目录，已存在时也不会报错。" },
          { command: "mkdir projects", topic: "新建文件夹", explanation: "<code>mkdir</code> 创建一个新目录；父目录必须已经存在。" },
          { command: "tree -L 2", topic: "查看目录树", difficulty: "general", explanation: "<code>tree</code> 以树状结构显示目录；<code>-L 2</code> 将展示深度限制为两层（可能需要先安装 tree）。" }
        ]
      },
      {
        title: "搜索与筛选", description: "使用关键词搜索文件内容，并用管道连接命令。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "grep -n error app.log", topic: "搜索文本", explanation: "<code>grep</code> 搜索匹配内容；<code>-n</code> 同时显示行号；这里在 <code>app.log</code> 中找 <code>error</code>。" },
          { command: "grep -i hello notes.txt", topic: "忽略大小写", explanation: "<code>-i</code> 让 <code>grep</code> 忽略大小写，因此 <code>Hello</code> 和 <code>hello</code> 都会匹配。" },
          { command: "ls | grep .txt", topic: "使用管道", difficulty: "complex", explanation: "<code>|</code>（管道）把左边命令的输出交给右边命令；这里从文件列表中筛选包含 <code>.txt</code> 的行。" },
          { command: "find . -name '*.txt'", topic: "查找文件", difficulty: "complex", explanation: "<code>find</code> 从 <code>.</code>（当前目录）开始查找；<code>-name</code> 按名称匹配。引号可避免星号被 shell 提前展开。" },
          { command: "grep -R \"TODO\" src/", topic: "递归搜索", difficulty: "complex", explanation: "<code>-R</code> 让 <code>grep</code> 递归搜索 <code>src/</code> 目录中的文件；这里查找 TODO 标记。" },
          { command: "find . -type f -size +10M", topic: "按大小查找", difficulty: "complex", explanation: "<code>-type f</code> 只找普通文件；<code>-size +10M</code> 匹配大于 10 MB 的文件。" },
          { command: "sort names.txt | uniq -c", topic: "排序去重", difficulty: "complex", explanation: "<code>sort</code> 排序后交给 <code>uniq -c</code>；<code>-c</code> 会统计连续重复行的次数。" },
          { command: "cut -d ':' -f 1 /etc/passwd", topic: "按分隔符取列", difficulty: "complex", explanation: "<code>cut</code> 按列提取文本；<code>-d ':'</code> 指定冒号为分隔符，<code>-f 1</code> 取第一列。" },
          { command: "history | tail -n 5", topic: "组合命令", difficulty: "complex", explanation: "管道把命令历史交给 <code>tail</code>；<code>-n 5</code> 只显示最后 5 条。" }
        ]
      },
      {
        title: "文件操作", description: "练习复制、移动和检查文件；操作前要认真核对路径。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "cp notes.txt backup.txt", topic: "复制文件", explanation: "<code>cp</code> 复制文件；第一个参数是来源，第二个参数是新副本的路径。" },
          { command: "mv draft.txt final.txt", topic: "移动或改名", explanation: "<code>mv</code> 移动文件，也常用于重命名；这里把 <code>draft.txt</code> 改名为 <code>final.txt</code>。" },
          { command: "touch todo.txt", topic: "创建空文件", difficulty: "simple", explanation: "<code>touch</code> 可以创建一个空文件；如果文件已经存在，通常会更新它的修改时间。" },
          { command: "file photo.jpg", topic: "识别文件类型", difficulty: "simple", explanation: "<code>file</code> 检查文件内容并报告它识别出的类型，不只依赖文件扩展名。" },
          { command: "cp -r photos/ backup/", topic: "复制目录", difficulty: "complex", explanation: "<code>-r</code> 表示递归复制目录及其内容；执行前要确认来源和目标路径，避免复制到错误位置。" },
          { command: "ln -s /opt/project project-link", topic: "创建软链接", difficulty: "complex", explanation: "<code>ln -s</code> 创建软链接；第一个路径是目标，第二个参数是链接名称。" },
          { command: "basename /home/lee/report.txt", topic: "提取文件名", explanation: "<code>basename</code> 从完整路径中取出最后的文件名，这里得到 <code>report.txt</code>。" }
        ]
      },
      {
        title: "权限与用户", description: "查看用户和文件权限，理解 chmod 的常用写法。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "id", topic: "查看用户 ID", difficulty: "simple", explanation: "<code>id</code> 显示当前用户的 UID、主组和所属组。" },
          { command: "groups", topic: "查看用户组", difficulty: "simple", explanation: "<code>groups</code> 列出当前用户所属的用户组。" },
          { command: "ls -l notes.txt", topic: "查看权限", difficulty: "simple", explanation: "<code>ls -l</code> 会显示文件类型、所有者、所属组和读写执行权限。" },
          { command: "chmod u+x script.sh", topic: "添加执行权限", explanation: "<code>chmod</code> 修改权限；<code>u+x</code> 表示给文件所有者（user）添加执行（x）权限。" },
          { command: "chmod 644 notes.txt", topic: "数字权限", explanation: "<code>644</code> 表示所有者可读写（6），组和其他用户只读（4）。请先理解权限再应用到真实文件。" },
          { command: "umask 022", topic: "默认权限掩码", difficulty: "complex", explanation: "<code>umask</code> 查看或设置新建文件的默认权限掩码；设置会影响当前 shell 后续创建的文件。" },
          { command: "chown alice:staff report.txt", topic: "更改所有者", difficulty: "complex", explanation: "<code>chown</code> 更改文件所有者和所属组；更改他人文件通常需要管理员权限，请谨慎使用。" }
        ]
      },
      {
        title: "进程与资源", description: "查看运行中的程序、系统负载和磁盘空间。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "ps", topic: "查看进程", difficulty: "simple", explanation: "<code>ps</code> 显示当前终端关联的进程。" },
          { command: "ps aux", topic: "查看全部进程", explanation: "<code>a</code> 显示其他用户的进程，<code>u</code> 使用易读格式，<code>x</code> 包含没有终端的进程。" },
          { command: "top", topic: "实时查看资源", explanation: "<code>top</code> 实时显示进程和系统资源占用；按 <code>q</code> 退出。" },
          { command: "free -h", topic: "查看内存", difficulty: "simple", explanation: "<code>free</code> 查看内存使用；<code>-h</code> 以 KB、MB、GB 等易读单位显示。" },
          { command: "df -h", topic: "查看磁盘空间", difficulty: "simple", explanation: "<code>df</code> 查看文件系统剩余空间；<code>-h</code> 使用易读单位显示。" },
          { command: "du -sh Documents", topic: "查看目录大小", explanation: "<code>du</code> 统计目录占用；<code>-s</code> 只给总计，<code>-h</code> 使用易读单位。" },
          { command: "uptime", topic: "查看运行时间", difficulty: "simple", explanation: "<code>uptime</code> 显示系统运行了多久、当前登录用户数和平均负载。" },
          { command: "ps aux | grep sshd", topic: "筛选进程", difficulty: "complex", explanation: "用管道把进程列表交给 <code>grep</code>，筛选名称中包含 <code>sshd</code> 的进程。" }
        ]
      },
      {
        title: "网络基础", description: "认识网络地址、连接状态和常见的连通性检查命令。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "hostname", topic: "查看主机名", difficulty: "simple", explanation: "<code>hostname</code> 显示这台 Linux 计算机的主机名。" },
          { command: "ip addr", topic: "查看网络地址", explanation: "<code>ip addr</code> 列出网络接口和 IP 地址；现代 Linux 常用 <code>ip</code> 工具查看网络信息。" },
          { command: "ping -c 4 example.com", topic: "检查连通性", explanation: "<code>ping</code> 测试网络连通性；<code>-c 4</code> 表示发送 4 次后停止。" },
          { command: "curl -I https://example.com", topic: "查看网站响应头", difficulty: "complex", explanation: "<code>curl</code> 访问指定网址；<code>-I</code> 只请求并显示 HTTP 响应头。" },
          { command: "ss -tuln", topic: "查看监听端口", difficulty: "complex", explanation: "<code>ss</code> 查看套接字；<code>-t</code> TCP、<code>-u</code> UDP、<code>-l</code> 监听中、<code>-n</code> 显示数字地址。" },
          { command: "dig example.com", topic: "查询域名", difficulty: "complex", explanation: "<code>dig</code> 查询 DNS 记录，帮助查看域名如何解析为网络地址（部分系统需安装 dnsutils）。" },
          { command: "ssh user@server", topic: "远程登录", difficulty: "complex", explanation: "<code>ssh</code> 通过加密连接登录远程主机；将示例用户名和主机名替换为你有权限访问的设备。" }
        ]
      },
      {
        title: "压缩与归档", description: "练习查看、创建和解压常见归档文件。", level: "基础", defaultDifficulty: "general",
        commands: [
          { command: "tar -tzf backup.tar.gz", topic: "查看归档内容", explanation: "<code>-t</code> 列出内容，<code>-z</code> 处理 gzip 压缩，<code>-f</code> 指定归档文件。" },
          { command: "tar -czf backup.tar.gz Documents/", topic: "创建 tar.gz", difficulty: "complex", explanation: "<code>-c</code> 创建归档，<code>-z</code> 使用 gzip 压缩，<code>-f</code> 后跟归档名；最后是要打包的目录。" },
          { command: "tar -xzf backup.tar.gz", topic: "解压 tar.gz", difficulty: "complex", explanation: "<code>-x</code> 解包，<code>-z</code> 处理 gzip 压缩，<code>-f</code> 指定归档文件。注意解压位置和文件名。" },
          { command: "zip -r backup.zip Documents/", topic: "创建 zip 压缩包", explanation: "<code>zip</code> 创建 zip 压缩包；<code>-r</code> 表示递归包含目录中的文件。" },
          { command: "unzip -l backup.zip", topic: "列出 zip 内容", difficulty: "simple", explanation: "<code>unzip -l</code> 只列出压缩包内的文件，不会解压它们。" },
          { command: "gzip report.txt", topic: "压缩单个文件", explanation: "<code>gzip</code> 使用 gzip 格式压缩文件，通常会生成 <code>report.txt.gz</code>。" }
        ]
      },
      {
        title: "重定向与管道", description: "学习命令输出的重定向、追加和组合方式。", level: "进阶", defaultDifficulty: "general",
        commands: [
          { command: "echo \"hello\"", topic: "输出带引号的文字", difficulty: "simple", explanation: "双引号把一段文字作为整体传给 <code>echo</code>，输出 hello。" },
          { command: "echo \"hello\" > hello.txt", topic: "重定向输出", explanation: "<code>&gt;</code> 把输出写入文件；若文件已存在会覆盖内容。练习时不要直接在重要文件上尝试。" },
          { command: "echo \"again\" >> hello.txt", topic: "追加输出", explanation: "<code>&gt;&gt;</code> 把输出追加到文件末尾，不会覆盖原有内容。" },
          { command: "ls | less", topic: "分页查看输出", explanation: "<code>|</code> 把 <code>ls</code> 的输出交给 <code>less</code> 分页查看；按 <code>q</code> 退出。" },
          { command: "sort names.txt | uniq", topic: "排序后去重", difficulty: "complex", explanation: "<code>sort</code> 先排序文本，再由 <code>uniq</code> 合并相邻的重复行。" },
          { command: "grep error app.log > errors.txt", topic: "保存筛选结果", difficulty: "complex", explanation: "先用 <code>grep</code> 筛选包含 error 的行，再用 <code>&gt;</code> 将结果写入文件（已存在时会覆盖）。" }
        ]
      }
    ];

const additionalCommands = [
  [
    { command: "uname", topic: "查看系统名称", difficulty: "simple", explanation: "<code>uname</code> 显示操作系统名称。" },
    { command: "uname -r", topic: "查看内核版本", difficulty: "general", explanation: "<code>-r</code> 显示 Linux 内核版本，常用于确认系统内核信息。" },
    { command: "uname -a", topic: "查看系统信息", difficulty: "general", explanation: "<code>-a</code> 显示系统名称、主机名、内核版本和硬件架构等信息。" },
    { command: "hostname", topic: "查看主机名", difficulty: "simple", explanation: "<code>hostname</code> 显示当前计算机在网络中的主机名。" },
    { command: "type cd", topic: "识别命令类型", difficulty: "general", explanation: "<code>type</code> 说明一个名称对应的是别名、shell 内置命令还是外部程序；<code>cd</code> 是 shell 内置命令。" },
    { command: "command -v python3", topic: "查找命令位置", difficulty: "general", explanation: "<code>command -v</code> 显示 shell 将运行哪个命令或它的路径。" },
    { command: "printenv HOME", topic: "查看环境变量", difficulty: "simple", explanation: "<code>printenv</code> 显示环境变量的值；<code>HOME</code> 通常是当前用户的家目录路径。" },
    { command: "help cd", topic: "查看内置命令帮助", difficulty: "general", explanation: "<code>help</code> 显示 Bash 内置命令的帮助；这里查看 <code>cd</code> 的说明。" },
    { command: "date \"+%Y-%m-%d\"", topic: "格式化日期", difficulty: "complex", explanation: "<code>date</code> 支持格式符；<code>%Y</code> 年、<code>%m</code> 月、<code>%d</code> 日。" },
    { command: "printf \"Linux practice\\n\"", topic: "格式化输出", difficulty: "complex", explanation: "<code>printf</code> 按格式输出文字；<code>\\n</code> 表示换行。" },
    { command: "which git", topic: "查找程序路径", difficulty: "general", explanation: "<code>which</code> 查找 PATH 中可执行程序的位置；如果没有安装 Git，可能不会返回路径。" },
    { command: "alias", topic: "查看命令别名", difficulty: "general", explanation: "<code>alias</code> 不带参数时显示当前 shell 中定义的命令别名。" },
    { command: "env | grep PATH", topic: "筛选环境变量", difficulty: "complex", explanation: "管道把环境变量列表交给 <code>grep</code>，只显示名称中包含 PATH 的行。" }
  ],
  [
    { command: "ls -lh", topic: "易读文件大小", difficulty: "general", explanation: "<code>-l</code> 显示详细列表，<code>-h</code> 将文件大小显示为 KB、MB 等易读单位。" },
    { command: "ls -lt", topic: "按时间排序", difficulty: "general", explanation: "<code>-l</code> 显示详细列表，<code>-t</code> 按最近修改时间排序。" },
    { command: "ls -A", topic: "显示隐藏文件", difficulty: "general", explanation: "<code>-A</code> 包含隐藏文件，但不显示代表当前目录和上级目录的 <code>.</code>、<code>..</code>。" },
    { command: "ls -R", topic: "递归列出目录", difficulty: "complex", explanation: "<code>-R</code> 递归列出子目录内容；目录很多时输出可能较长。" },
    { command: "head -n 20 notes.txt", topic: "查看前 20 行", difficulty: "general", explanation: "<code>head</code> 显示文件开头；<code>-n 20</code> 指定显示 20 行。" },
    { command: "tail -f app.log", topic: "持续查看日志", difficulty: "complex", explanation: "<code>-f</code> 持续显示新增的日志内容；按 <code>Ctrl+C</code> 退出。" },
    { command: "nl -ba notes.txt", topic: "显示行号", difficulty: "general", explanation: "<code>nl</code> 给文本行添加行号；<code>-ba</code> 也为空行编号。" },
    { command: "sed -n '1,5p' notes.txt", topic: "选取指定行", difficulty: "complex", explanation: "<code>sed -n</code> 关闭默认输出；<code>1,5p</code> 只打印第 1 到第 5 行。" },
    { command: "ls -1", topic: "每行显示一个文件", difficulty: "simple", explanation: "<code>-1</code>（数字一）让 <code>ls</code> 每行显示一个文件名。" },
    { command: "du -h notes.txt", topic: "查看文件占用", difficulty: "general", explanation: "<code>du</code> 查看文件或目录占用的磁盘空间；<code>-h</code> 使用易读单位。" },
    { command: "xxd -l 16 sample.bin", topic: "查看文件十六进制", difficulty: "complex", explanation: "<code>xxd</code> 以十六进制形式查看文件；<code>-l 16</code> 只查看前 16 个字节。" },
    { command: "od -An -tx1 sample.bin", topic: "查看字节内容", difficulty: "complex", explanation: "<code>od</code> 显示文件字节；<code>-An</code> 隐藏地址，<code>-tx1</code> 按单字节十六进制输出。" }
  ],
  [
    { command: "cd /", topic: "进入根目录", difficulty: "simple", explanation: "<code>/</code> 是 Linux 文件系统的根目录；<code>cd /</code> 会进入根目录。" },
    { command: "cd -", topic: "返回上一个目录", difficulty: "general", explanation: "<code>cd -</code> 在当前目录和上一次所在目录之间切换。" },
    { command: "cd /var/log", topic: "进入系统日志目录", difficulty: "simple", explanation: "<code>cd</code> 后跟绝对路径可直接进入指定目录；系统日志常放在 <code>/var/log</code>。" },
    { command: "cd ../..", topic: "向上两级", difficulty: "general", explanation: "每个 <code>..</code> 表示上一级目录，所以连续两个会向上移动两层。" },
    { command: "pwd -P", topic: "显示真实路径", difficulty: "general", explanation: "<code>-P</code> 显示当前目录的物理路径，解析路径中的符号链接。" },
    { command: "ls -d */", topic: "只列出子目录", difficulty: "complex", explanation: "<code>-d</code> 列出目录本身，<code>*/</code> 匹配当前目录下的子目录。" },
    { command: "rmdir empty-folder", topic: "删除空目录", difficulty: "general", explanation: "<code>rmdir</code> 只能删除空目录；它不会删除目录里的文件。" },
    { command: "mkdir -v reports", topic: "显示创建过程", difficulty: "general", explanation: "<code>-v</code>（verbose）在创建目录时显示操作信息。" },
    { command: "mkdir -p work/src work/test", topic: "一次创建多个目录", difficulty: "general", explanation: "<code>-p</code> 可创建缺少的父目录；这里同时创建两个目录路径。" },
    { command: "realpath notes.txt", topic: "查看绝对路径", difficulty: "general", explanation: "<code>realpath</code> 将路径解析为绝对路径；目标文件或目录通常需要存在。" },
    { command: "dirs", topic: "查看目录栈", difficulty: "complex", explanation: "<code>dirs</code> 显示 shell 的目录栈，常和 <code>pushd</code>、<code>popd</code> 配合使用。" },
    { command: "pushd projects", topic: "切换并保存目录", difficulty: "complex", explanation: "<code>pushd</code> 切换到指定目录，并把原目录保存在目录栈中，方便之后返回。" },
    { command: "popd", topic: "返回目录栈位置", difficulty: "complex", explanation: "<code>popd</code> 移除目录栈顶部并切换到该目录；需要目录栈中已有记录。" },
    { command: "find . -maxdepth 2 -type d", topic: "查看浅层目录", difficulty: "complex", explanation: "<code>-maxdepth 2</code> 限制查找深度，<code>-type d</code> 只匹配目录。" }
  ],
  [
    { command: "grep -c error app.log", topic: "统计匹配行数", difficulty: "general", explanation: "<code>-c</code> 让 <code>grep</code> 输出匹配行的数量，而不是匹配行内容。" },
    { command: "grep -v DEBUG app.log", topic: "排除匹配行", difficulty: "general", explanation: "<code>-v</code> 反转匹配结果，显示不包含 <code>DEBUG</code> 的行。" },
    { command: "grep -w root /etc/passwd", topic: "匹配完整单词", difficulty: "general", explanation: "<code>-w</code> 要求匹配完整单词，避免匹配更长单词中的相同片段。" },
    { command: "grep -E 'error|warning' app.log", topic: "扩展正则搜索", difficulty: "complex", explanation: "<code>-E</code> 启用扩展正则表达式；竖线 <code>|</code> 表示匹配 error 或 warning。" },
    { command: "grep -n '^[A-Z]' names.txt", topic: "用正则匹配行首", difficulty: "complex", explanation: "正则中的 <code>^</code> 表示行首，<code>[A-Z]</code> 表示一个大写英文字母。" },
    { command: "find . -type f", topic: "查找普通文件", difficulty: "general", explanation: "<code>-type f</code> 让 <code>find</code> 只查找普通文件，不包含目录。" },
    { command: "find . -iname '*.jpg'", topic: "忽略大小写查找", difficulty: "complex", explanation: "<code>-iname</code> 按名称查找且忽略大小写；引号可避免星号被 shell 提前展开。" },
    { command: "find . -mtime -7 -type f", topic: "查找近期修改文件", difficulty: "complex", explanation: "<code>-mtime -7</code> 匹配最近 7 天内修改的文件；<code>-type f</code> 限定为普通文件。" },
    { command: "awk '{print $1}' access.log", topic: "提取文本第一列", difficulty: "complex", explanation: "<code>awk</code> 默认按空白分列；<code>$1</code> 表示每一行的第一列。" },
    { command: "sed -n '10,20p' app.log", topic: "查看指定行范围", difficulty: "complex", explanation: "<code>sed -n</code> 关闭默认输出；<code>10,20p</code> 打印第 10 到第 20 行。" },
    { command: "rg TODO src/", topic: "快速搜索代码", difficulty: "general", explanation: "<code>rg</code>（ripgrep）递归搜索文件内容；部分系统可能需要单独安装。" }
  ],
  [
    { command: "cp -i notes.txt backup.txt", topic: "复制前询问", difficulty: "general", explanation: "<code>-i</code> 在覆盖目标文件前询问确认，降低误覆盖风险。" },
    { command: "cp -v notes.txt backup.txt", topic: "显示复制过程", difficulty: "general", explanation: "<code>-v</code> 在复制时显示正在处理的文件名。" },
    { command: "cp -a project/ project-backup/", topic: "保留属性复制目录", difficulty: "complex", explanation: "<code>-a</code> 归档模式递归复制，并尽量保留权限、时间等属性；先确认目标路径。" },
    { command: "mv -i draft.txt final.txt", topic: "移动前询问", difficulty: "general", explanation: "<code>-i</code> 在覆盖已有目标前先询问确认。" },
    { command: "mv -n draft.txt archive/", topic: "避免覆盖移动", difficulty: "general", explanation: "<code>-n</code> 不覆盖已存在的目标文件；这里把文件移入 archive 目录。" },
    { command: "install -m 644 config.example config.bak", topic: "复制并设置权限", difficulty: "complex", explanation: "<code>install</code> 复制文件并设置权限；<code>-m 644</code> 指定权限为所有者可读写、其他人只读。" },
    { command: "readlink project-link", topic: "查看软链接目标", difficulty: "general", explanation: "<code>readlink</code> 显示符号链接指向的路径。" },
    { command: "basename /var/log/syslog", topic: "从路径提取名称", difficulty: "simple", explanation: "<code>basename</code> 提取路径最后一部分，这里得到 <code>syslog</code>。" },
    { command: "dirname /var/log/syslog", topic: "从路径提取目录", difficulty: "general", explanation: "<code>dirname</code> 提取文件路径所在的目录，这里得到 <code>/var/log</code>。" },
    { command: "rm -i old-notes.txt", topic: "交互式删除文件", difficulty: "complex", explanation: "<code>rm</code> 删除文件；<code>-i</code> 会先询问确认。删除后通常无法轻易恢复，请核对文件名。" },
    { command: "rmdir empty-backup", topic: "删除空文件夹", difficulty: "general", explanation: "<code>rmdir</code> 只删除空目录，不会递归删除目录中的内容。" },
    { command: "mkdir -p archive/2026", topic: "创建多级文件夹", difficulty: "simple", explanation: "<code>-p</code> 自动创建路径中不存在的父目录。" },
    { command: "cp --parents report.txt backup/", topic: "保留目录结构复制", difficulty: "complex", explanation: "<code>--parents</code> 在目标路径中保留源文件的目录结构；先检查目标目录。" }
  ],
  [
    { command: "ls -ld shared/", topic: "查看目录权限", difficulty: "simple", explanation: "<code>-d</code> 显示目录本身而不是目录内容，<code>-l</code> 显示详细权限。" },
    { command: "chmod g+w report.txt", topic: "给用户组添加写权限", difficulty: "general", explanation: "<code>g+w</code> 给文件所属组添加写权限；更改前确认这是预期权限。" },
    { command: "chmod o-rwx private.txt", topic: "移除其他用户权限", difficulty: "general", explanation: "<code>o-rwx</code> 移除其他用户的读、写、执行权限。" },
    { command: "chmod 755 deploy.sh", topic: "设置常用脚本权限", difficulty: "general", explanation: "<code>755</code> 表示所有者可读写执行，组和其他用户可读、执行。" },
    { command: "chmod 600 private.txt", topic: "设置私有文件权限", difficulty: "general", explanation: "<code>600</code> 表示只有文件所有者可读写，其他用户没有权限。" },
    { command: "chgrp developers report.txt", topic: "更改所属组", difficulty: "complex", explanation: "<code>chgrp</code> 更改文件所属组；你需要有足够权限才能修改。" },
    { command: "getfacl report.txt", topic: "查看访问控制列表", difficulty: "complex", explanation: "<code>getfacl</code> 查看文件的访问控制列表（ACL），能显示比传统权限位更细的规则。" },
    { command: "setfacl -m u:lee:r notes.txt", topic: "为用户添加 ACL", difficulty: "complex", explanation: "<code>setfacl</code> 修改 ACL；<code>u:lee:r</code> 为用户 lee 添加只读权限。执行前核对用户和文件。" },
    { command: "sudo -l", topic: "查看 sudo 权限", difficulty: "general", explanation: "<code>sudo -l</code> 列出当前用户被允许使用 sudo 执行的命令；不会执行这些命令。" },
    { command: "namei -l /home/lee/report.txt", topic: "逐级查看路径权限", difficulty: "complex", explanation: "<code>namei -l</code> 展示路径每一级目录和文件的权限，有助于排查访问问题。" },
    { command: "stat -c '%A %a %n' notes.txt", topic: "格式化查看权限", difficulty: "complex", explanation: "<code>stat -c</code> 指定输出格式；<code>%A</code> 权限文本、<code>%a</code> 数字权限、<code>%n</code> 文件名。" },
    { command: "last -n 5", topic: "查看最近登录记录", difficulty: "general", explanation: "<code>last</code> 显示系统登录历史；<code>-n 5</code> 限制为最近 5 条记录。" },
    { command: "umask -S", topic: "以符号形式查看掩码", difficulty: "complex", explanation: "<code>-S</code> 以可读的符号形式显示当前 shell 的默认权限掩码。" }
  ],
  [
    { command: "ps -ef", topic: "完整格式查看进程", difficulty: "general", explanation: "<code>-e</code> 选择所有进程，<code>-f</code> 使用完整格式显示进程信息。" },
    { command: "pgrep -a sshd", topic: "按名称查进程", difficulty: "general", explanation: "<code>pgrep</code> 按名称查找进程；<code>-a</code> 同时显示完整命令行。" },
    { command: "pidof sshd", topic: "查看程序进程号", difficulty: "general", explanation: "<code>pidof</code> 查找指定程序正在运行的进程 ID；程序未运行时不会有结果。" },
    { command: "ps -u \"$USER\"", topic: "查看自己的进程", difficulty: "complex", explanation: "<code>-u</code> 按用户筛选；<code>$USER</code> 是当前登录用户名对应的环境变量。" },
    { command: "jobs -l", topic: "查看后台任务", difficulty: "general", explanation: "<code>jobs -l</code> 列出当前 shell 启动的后台或暂停任务，并显示进程 ID。" },
    { command: "vmstat 1 5", topic: "观察系统资源变化", difficulty: "complex", explanation: "<code>vmstat</code> 报告进程、内存和 I/O 状态；参数表示每秒采样一次，共 5 次。" },
    { command: "watch -n 2 df -h", topic: "定时刷新磁盘信息", difficulty: "complex", explanation: "<code>watch</code> 每两秒重复运行 <code>df -h</code>；按 <code>Ctrl+C</code> 退出。" },
    { command: "lsof -p 1234", topic: "查看进程打开的文件", difficulty: "complex", explanation: "<code>lsof</code> 列出进程打开的文件；将示例进程号 <code>1234</code> 替换为实际 PID。" },
    { command: "kill -0 1234", topic: "检查进程是否存在", difficulty: "complex", explanation: "<code>kill -0</code> 不发送终止信号，只检查是否有权限向指定 PID 发送信号。" },
    { command: "ps -o pid,comm,%cpu,%mem", topic: "选择进程显示列", difficulty: "complex", explanation: "<code>-o</code> 指定要显示的列：进程号、命令名、CPU 和内存占用。" },
    { command: "free -m", topic: "以 MB 查看内存", difficulty: "simple", explanation: "<code>-m</code> 让 <code>free</code> 以 MiB 为单位显示内存统计。" },
    { command: "df -i", topic: "查看 inode 使用量", difficulty: "complex", explanation: "<code>-i</code> 显示 inode 使用情况；文件系统 inode 用尽时，即使还有磁盘空间也可能无法新建文件。" }
  ],
  [
    { command: "ip route", topic: "查看路由表", difficulty: "general", explanation: "<code>ip route</code> 显示系统的网络路由规则和默认网关。" },
    { command: "ip link", topic: "查看网络接口", difficulty: "general", explanation: "<code>ip link</code> 显示网络接口及其启用状态。" },
    { command: "ip -s link", topic: "查看接口流量统计", difficulty: "complex", explanation: "<code>-s</code> 显示网络接口收发数据包和错误的统计信息。" },
    { command: "ping -c 1 127.0.0.1", topic: "测试本机网络栈", difficulty: "simple", explanation: "<code>127.0.0.1</code> 是本机回环地址；<code>-c 1</code> 只发送一次测试包。" },
    { command: "getent hosts example.com", topic: "查询主机地址", difficulty: "general", explanation: "<code>getent hosts</code> 通过系统配置的名称服务查询主机地址。" },
    { command: "dig +short example.com", topic: "简洁查询 DNS", difficulty: "general", explanation: "<code>+short</code> 让 <code>dig</code> 只输出简短的 DNS 查询结果。" },
    { command: "nslookup example.com", topic: "使用 nslookup 查询域名", difficulty: "general", explanation: "<code>nslookup</code> 查询域名对应的 DNS 信息；部分系统需要安装相关工具。" },
    { command: "ss -tn", topic: "查看 TCP 连接", difficulty: "complex", explanation: "<code>-t</code> 只显示 TCP 套接字，<code>-n</code> 以数字形式显示地址和端口。" },
    { command: "ip route get 1.1.1.1", topic: "查询目标路由", difficulty: "complex", explanation: "<code>ip route get</code> 显示系统访问指定 IP 时会选择的路由和网络接口。" },
    { command: "traceroute -m 5 example.com", topic: "追踪网络路径", difficulty: "complex", explanation: "<code>traceroute</code> 追踪到目标的网络跳点；<code>-m 5</code> 限制最多 5 跳。" },
    { command: "curl --max-time 5 https://example.com", topic: "设置请求超时", difficulty: "complex", explanation: "<code>--max-time 5</code> 将请求最长时间限制为 5 秒；命令会连接到示例网站。" },
    { command: "wget --spider https://example.com", topic: "检查网址是否可访问", difficulty: "complex", explanation: "<code>--spider</code> 检查网址而不下载文件；需要网络连接和 wget 工具。" },
    { command: "nc -vz example.com 443", topic: "测试端口连通性", difficulty: "complex", explanation: "<code>nc</code> 测试到示例主机 443 端口的连接；<code>-z</code> 只扫描，<code>-v</code> 显示详情。" }
  ],
  [
    { command: "tar -cf backup.tar Documents/", topic: "创建 tar 归档", difficulty: "general", explanation: "<code>-c</code> 创建归档，<code>-f</code> 指定归档名；此命令只打包，不压缩。" },
    { command: "tar -czvf backup.tar.gz Documents/", topic: "创建并显示压缩过程", difficulty: "complex", explanation: "<code>-c</code> 创建、<code>-z</code> gzip 压缩、<code>-v</code> 显示过程、<code>-f</code> 指定归档名。" },
    { command: "tar -xvf backup.tar", topic: "解开 tar 归档", difficulty: "general", explanation: "<code>-x</code> 解包，<code>-v</code> 显示处理过程，<code>-f</code> 指定归档文件；注意当前解压目录。" },
    { command: "tar -xvzf backup.tar.gz", topic: "显示 gzip 解压过程", difficulty: "complex", explanation: "<code>-x</code> 解包，<code>-z</code> 处理 gzip，<code>-v</code> 显示过程，<code>-f</code> 指定归档文件。" },
    { command: "tar -cjf backup.tar.bz2 Documents/", topic: "创建 bzip2 压缩包", difficulty: "complex", explanation: "<code>-j</code> 使用 bzip2 压缩；<code>-c</code> 创建归档，<code>-f</code> 指定归档名。" },
    { command: "gzip -k report.txt", topic: "压缩并保留原文件", difficulty: "general", explanation: "<code>-k</code> 在生成压缩文件后保留原始文件，避免默认移除源文件。" },
    { command: "bzip2 -k report.txt", topic: "使用 bzip2 压缩", difficulty: "general", explanation: "<code>bzip2</code> 使用 bzip2 算法压缩；<code>-k</code> 保留原始文件。" },
    { command: "xz -l backup.tar.xz", topic: "查看 xz 压缩信息", difficulty: "complex", explanation: "<code>xz -l</code> 显示 xz 压缩文件的大小和压缩率等信息。" },
    { command: "zip -9 backup.zip notes.txt", topic: "提高 zip 压缩率", difficulty: "general", explanation: "<code>-9</code> 使用较高压缩等级；压缩时间可能增加。" },
    { command: "unzip -t backup.zip", topic: "测试 zip 文件完整性", difficulty: "general", explanation: "<code>-t</code> 测试压缩包内容是否能正常读取，不会解压文件。" },
    { command: "unzip -d restored backup.zip", topic: "指定解压目录", difficulty: "general", explanation: "<code>-d restored</code> 将 zip 文件解压到 <code>restored</code> 目录。" },
    { command: "zcat app.log.gz | head -n 5", topic: "直接查看压缩日志", difficulty: "complex", explanation: "<code>zcat</code> 将 gzip 内容输出到终端，再由管道交给 <code>head</code> 查看前 5 行。" },
    { command: "sha256sum backup.tar.gz", topic: "计算文件校验和", difficulty: "general", explanation: "<code>sha256sum</code> 计算 SHA-256 校验值，可用于比较文件是否完整一致。" },
    { command: "7z l backup.7z", topic: "查看 7z 压缩包", difficulty: "complex", explanation: "<code>7z l</code> 列出 7z 压缩包内容；需要系统安装 p7zip 或 7-Zip 命令行工具。" }
  ],
  [
    { command: "sort names.txt", topic: "排序文本行", difficulty: "simple", explanation: "<code>sort</code> 按默认规则排序文本行并输出结果，不会修改原文件。" },
    { command: "uniq names.txt", topic: "过滤相邻重复行", difficulty: "general", explanation: "<code>uniq</code> 只合并相邻的重复行；通常先用 <code>sort</code> 排序。" },
    { command: "tee output.txt", topic: "同时显示并保存输出", difficulty: "general", explanation: "<code>tee</code> 将管道输入同时显示在终端并写入文件；文件已存在时会覆盖。" },
    { command: "grep -n error app.log | tee matches.txt", topic: "查看并保存搜索结果", difficulty: "complex", explanation: "<code>grep</code> 搜索错误行，<code>tee</code> 将结果显示出来并保存到文件。" },
    { command: "sort names.txt | uniq -c | sort -nr", topic: "统计并按数量排序", difficulty: "complex", explanation: "先排序，再用 <code>uniq -c</code> 统计相邻重复行，最后 <code>sort -nr</code> 按数字倒序排列。" },
    { command: "grep -n error app.log | wc -l", topic: "统计匹配行数", difficulty: "complex", explanation: "先找出包含 error 的行，再通过 <code>wc -l</code> 统计这些行的数量。" },
    { command: "cut -d ':' -f 1 /etc/passwd | sort", topic: "提取并排序用户名", difficulty: "complex", explanation: "<code>cut</code> 按冒号分隔并取第一列，再通过管道交给 <code>sort</code> 排序。" },
    { command: "find . -type f | wc -l", topic: "统计文件数量", difficulty: "complex", explanation: "<code>find</code> 列出普通文件，再由 <code>wc -l</code> 统计输出行数。" },
    { command: "printf '%s\\n' pear apple | sort", topic: "格式化文本并排序", difficulty: "complex", explanation: "<code>printf</code> 为每个字符串输出一行；管道将结果交给 <code>sort</code> 排序。" },
    { command: "paste names.txt scores.txt", topic: "并排合并文件列", difficulty: "general", explanation: "<code>paste</code> 将多个文件按行并排合并，默认用制表符分隔。" },
    { command: "ls -l 2>/dev/null", topic: "隐藏错误输出", difficulty: "complex", explanation: "<code>2&gt;</code> 重定向标准错误；<code>/dev/null</code> 丢弃这些错误信息。" },
    { command: "some-command >> app.log 2>&1", topic: "合并追加输出", difficulty: "complex", explanation: "<code>&gt;&gt;</code> 追加标准输出，<code>2&gt;&amp;1</code> 再将标准错误也指向同一位置；some-command 是占位示例。" },
    { command: "printf '%s\\n' apple pear | sort -r", topic: "反向排序", difficulty: "general", explanation: "<code>sort -r</code> 反向排序；<code>printf</code> 将两个词分别输出到独立行。" },
    { command: "ls -l | awk '{print $9}'", topic: "提取列表中的文件名", difficulty: "complex", explanation: "<code>awk</code> 按空白分列并打印第九列；不同系统的 <code>ls</code> 输出格式可能不同。" }
  ]
];

window.LINUX_LESSONS.forEach((lesson, index) => {
  lesson.commands.push(...additionalCommands[index]);
});
