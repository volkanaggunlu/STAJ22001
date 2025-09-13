sudo apt update
sudo apt upgrade -y

gotta install
- git
    sudo apt install git -y
- gh
    (type -p wget >/dev/null || (sudo apt update && sudo apt-get install wget -y)) \
	&& sudo mkdir -p -m 755 /etc/apt/keyrings \
	&& wget -qO- https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
	&& sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
	&& echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
	&& sudo apt update \
	&& sudo apt install gh -y

    sudo apt update

    sudo apt install gh

    gh auth login
   
- docker
    sudo apt install apt-transport-https ca-certificates curl software-properties-common gnupg lsb-release -y

    curl -fsSL https://download.docker.com/linux/debian/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

    echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/debian $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

    sudo apt update

    sudo apt install docker-ce docker-ce-cli containerd.io -y

    sudo systemctl start docker
    sudo systemctl enable docker

    sudo usermod -aG docker $USER
    docker --version
- node && npm
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

    sudo apt-get install -y nodejs
    
    node -v
    npm -v  
- tmux
    sudo apt install tmux -y
- nginx
    sudo apt install nginx -y

    sudo systemctl status nginx

    sudo nano /etc/nginx/sites-available/selfyarns.com
    
    the config is below. starts with the comment line (the line with "#Redirect from non-www to www")
```
# Redirect from non-www to www
server {
    listen 80;
    server_name selfyarns.com;
    return 301 http://www.selfyarns.com$request_uri;
}

# Main server block
server {
    listen 80;
    server_name www.selfyarns.com;

    # Allow bigger requests (for huge images they upload to reviews)
    client_max_body_size 50M;

    # API locations
    location /api {
        proxy_pass http://localhost:8888; 
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # All other locations
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

then run the stuff below:

sudo ln -s /etc/nginx/sites-available/selfyarns.com /etc/nginx/sites-enabled/

# Test the configuration
sudo nginx -t

# If test passes, reload nginx
sudo systemctl reload nginx


# backend needs write power on stuff, might need to run this everytime you reset it
sudo chmod -R 777 ./ecommerce-backend

# Configure the .env variables and install npm packages.
development -> production (live ise)
test_mode=1 -> test_mode=0 (live ise)

# download mongo tools
wget "https://fastdl.mongodb.org/tools/db/mongodb-database-tools-debian12-x86_64-100.10.0.tgz"
tar -xvzf mongodb-database-tools-debian12-x86_64-100.10.0.tgz
cd mongodb-database-tools-debian12-x86_64-100.10.0
sudo mv bin/* /usr/local/bin/
mongodump --version


# Install nginx certbot
sudo apt install certbot python3-certbot-nginx -y

# open 34366 port from firewall rules

# SHUT DOWN THE LIVE WEBSITE! (if migrating it)

# do the dns stuff on wix, or on namecheap if creating a staging environment (for emresafacelik.com)

# Get SSL certificates for the domains
sudo certbot --nginx -d selfyarns.com
sudo certbot --nginx -d www.selfyarns.com

# mongodump dosyasını oluştur. Komut test database'ini olduğun klasörde mongodb_dump adlı klasör yaratıp ona çıkarır.
mongodump --host localhost --port 27017 --db test --username root --password example --authenticationDatabase admin --out ./mongodb_dump
sudo zip -r mongodb_dump.zip mongodb_dump/

# mongo dump dosyasını compute engine'e yükledikten sonra backendi başlat ve aşağıdaki komutu çalıştır. Komut olduğun klasördeki mongodb klasöründeki test databaseini mongodb'ye yükler.
unzip mongodb_dump.zip -d mongodb_dump/
mongorestore --host localhost --port 27017 --db test --username root --password example --authenticationDatabase admin ./mongodb_dump/test

# backend'in public dosyasını da compute engine'e yükle ve backend'in project root'una at

# Might need permissions via chown or chmod
sudo chmod -R 777 ecommerce-backend/

!!!!!!!!!!!! DONT USE THE ONE BELOW, LIKE EVER!!!!!!!!!!
<!-- mongorestore --host localhost --port 27017 --db test --username root --password example --authenticationDatabase admin --drop ./mongodb_dump/test -->

# might need to do the following: sudo chmod -R 777 ecommerce-backend/ 

# frontendi de çalıştır.

