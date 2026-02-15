module.exports = {
  apps : [{
    script: 'index.js',
    watch: '.'
  }],

  deploy : {
    production : {
      key  : 'C:/Users/Sam/.ssh/id_ed25519',
      user : 'system',
      host : '209.38.89.182 ',
      ref  : 'main',
      repo : 'https://github.com/yeahgoodcreative/test-api.git',
      path : '/home/system/test-api',
      'pre-deploy-local': '',
      'post-deploy' : 'npm install && pm2 reload ecosystem.config.js --env production',
      'pre-setup': ''
    }
  }
};
