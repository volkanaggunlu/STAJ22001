module.exports = {
  apps: [
    {
      name: 'ecommerce-backend',
      script: './src/app.js',
      cwd: '/home/gokhan/aa/ecommerce-AA/ecommerce-backend',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 8889
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 8889
      },
      log_file: '/home/gokhan/aa/ecommerce-AA/logs/backend.log',
      error_file: '/home/gokhan/aa/ecommerce-AA/logs/backend-error.log',
      out_file: '/home/gokhan/aa/ecommerce-AA/logs/backend-out.log',
      pid_file: '/home/gokhan/aa/ecommerce-AA/logs/backend.pid',
      watch: false,
      ignore_watch: ['node_modules', 'logs'],
      max_memory_restart: '1G',
      restart_delay: 1000,
      min_uptime: '10s',
      max_restarts: 5
    },
    {
      name: 'ecommerce-frontend',
      script: 'npm',
      args: 'start',
      cwd: '/home/gokhan/aa/ecommerce-AA/ecommerce-frontend',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3003
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3003
      },
      log_file: '/home/gokhan/aa/ecommerce-AA/logs/frontend.log',
      error_file: '/home/gokhan/aa/ecommerce-AA/logs/frontend-error.log',
      out_file: '/home/gokhan/aa/ecommerce-AA/logs/frontend-out.log',
      pid_file: '/home/gokhan/aa/ecommerce-AA/logs/frontend.pid',
      watch: false,
      ignore_watch: ['node_modules', 'logs', '.next'],
      max_memory_restart: '1G',
      restart_delay: 1000,
      min_uptime: '10s',
      max_restarts: 5
    }
  ]
}; 