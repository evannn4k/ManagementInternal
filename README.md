
# Management Internal

This website is used for project and task management, featuring tools such as task kanban boards, comments, document uploads, sprint project, etc.
## Installation

Clone the project :

```bash
  git clone https://github.com/evannn4k/ManagementInternal.git
```

Go to the project directory :

```bash
  cd ManagementInternal
```

Instal php packages :

```bash
  composer install
```

Instal node packages :

```bash
  bun install
```

Setup .env file, copy from .env.example

Setup database by running migration command :

```bash
  php artisan migrate
```

Setup app key by running :

```bash
  php artisan key:generate
```
## Run Locally

Start the server

```bash
  php artisan dev
```


