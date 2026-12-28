# GitHub Auto Follow Manager

An automated GitHub follower synchronization tool built with **Node.js**, **JavaScript**, and **GitHub REST API**.

The project automatically compares your GitHub followers and following lists, then synchronizes them by following users who follow you and unfollowing users who no longer follow you.

## ✨ Features

- Automatically fetches GitHub followers and following.
- Compares both lists to identify differences.
- Automatically follows users who follow you.
- Unfollows users who don't follow you back.
- Runs automatically every 5 minutes using GitHub Actions.
- Works in the cloud without keeping your computer running.

## 🛠️ Technologies

- Node.js
- JavaScript (ES Modules)
- GitHub REST API
- GitHub Actions
- dotenv

## 📁 Project Structure

```text
GitHub-Auto-Follow-Manager/
├── src/
│   ├── github.js
│   ├── followerManager.js
│   └── scheduler.js
├── data/
│   └── followers.json
├── .github/
│   └── workflows/
│       └── auto-follow.yml
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── index.js
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ali-Git-1/GitHub-Auto-Follow-Manager.git
cd GitHub-Auto-Follow-Manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a GitHub Personal Access Token

Create a Fine-grained Personal Access Token from:

https://github.com/settings/personal-access-tokens

Under **Account permissions**, grant:

- Followers: Read and write

Never share your token or commit it to your repository.

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GITHUB_TOKEN=your_github_token
GITHUB_USERNAME=your_github_username
```

Replace the placeholder values with your own credentials.

### 5. Run locally

```bash
node index.js
```

## ⚙️ GitHub Actions Setup

The project uses GitHub Actions to run automatically every 5 minutes.

To enable cloud automation:

1. Open your repository on GitHub.
2. Go to **Settings → Secrets and variables → Actions**.
3. Create a new repository secret named:

```text
GH_PAT
```

4. Paste your GitHub Personal Access Token as its value.
5. Make sure the workflow file is available in your repository's default branch.

The workflow will automatically execute the script according to its schedule.

You can also trigger it manually from the **Actions** tab using **Run workflow**.

## 🔄 How It Works

1. Connects to GitHub using your Personal Access Token.
2. Retrieves your followers and following lists.
3. Compares both lists.
4. Follows users who follow you but whom you don't follow.
5. Unfollows users you follow who don't follow you back.

## ⚠️ Important Notes

- The script may unfollow accounts you manually follow if they don't follow you back.
- GitHub Actions scheduled executions may be delayed.
- The script requires a token with Followers read and write permissions.
- Keep your token private and never upload your `.env` file.
- Automated follow/unfollow activity is subject to GitHub's rate limits and policies.

## 📄 License

This project is open-source and available under the MIT License.

## 👨‍💻 Author

**Ali Arabpour**

- GitHub: [@Ali-Git-1](https://github.com/Ali-Git-1)
- Portfolio: [aliarabpour.ir](https://aliarabpour.ir)
