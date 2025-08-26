
const { NodeSSH } = require('node-ssh')

class AutoUpload {
    constructor(options) {
        // host, username, password, remotePath
        this.host = options.host
        this.username = options.username
        this.password = options.password
        this.remotePath = options.remotePath // 服务器文件路径
        this.ssh = new NodeSSH()
    }
    apply(compiler) {
        // 注册插件 compiler【贯穿生命周期】 ； compilation 【编译周期】
        // 完成事件： hooks afterEmit 资源输出到文件夹
        compiler.hooks.afterEmit.tapAsync('autoUpload', async (compilation, callback) => {
            // 获取输出文件夹路径
            const outputPath = compilation.outputOptions
            // outputPath.path 输出文件夹路径
            // 连接远程服务器 SSH
            await this.connect()
            // 删除原有文件夹的内容 强制删除文件夹内容
            this.ssh.execCommand(`rm -rf ${this.remotePath}/*`)
            // 文件夹上传到服务器
            await this.upload(outputPath.path)
            // 关闭ssh连接
            this.ssh.dispose()
            // 完成操作
            callback()
        })
    }
    async connect() {
        // 与服务器建立连接
        await this.ssh.connect({
            host: this.host,
            username: this.username,
            password: this.password
        })
        console.log('服务器连接成功');
    }
    async upload(localPath) {
        // 上传方法
        const status = await this.ssh.putDirectory(localPath, this.remotePath, {
            recursive: true, // 递归上传
            concurrency: 10, // 并发上传数量
        })
        if (status) {
            console.log('===============files upload success=====================');
        }

    }
}
module.exports = AutoUpload
module.exports.AutoUpload = AutoUpload