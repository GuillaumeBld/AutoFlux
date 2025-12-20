# AutoFlux

![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)

**AutoFlux** is an open-source SaaS platform for automated batch processing of AutoCAD DWG files. Built for CAD professionals, engineering firms, and architects who need to convert, extract, and process DWG files at scale.

## Features

- **Batch DWG Processing**: Convert multiple DWG files to PDF, PNG, or JPEG formats
- **Metadata Extraction**: Extract data and properties from DWG files
- **Job Queue Management**: Reliable background processing with real-time status updates
- **User Dashboard**: Track processing history, download results, and manage templates
- **Subscription Tiers**: Freemium model with flexible pricing options
- **API Integration**: RESTful API for programmatic access
- **Template System**: Save and reuse processing configurations

## Tech Stack

### Frontend
- **Next.js 14** - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Accessible component library
- **React Query** - Data fetching and caching

### Backend
- **Node.js 20** - Runtime environment
- **Express.js** - Web application framework
- **PostgreSQL 15** - Primary database
- **Redis** - Caching and job queue
- **Bull Queue** - Job processing system
- **Prisma** - Database ORM

### Infrastructure
- **VPS + Dokploy** - Container orchestration
- **AWS S3** - File storage
- **ConvertAPI** - DWG conversion service
- **Stripe** - Payment processing
- **Traefik** - Reverse proxy and SSL termination

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL 15+
- Redis 7+
- Docker and Docker Compose (for deployment)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/GuillaumeBld/AutoFlux.git
cd AutoFlux
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:3000` to access the application.

## Deployment

For production deployment, see the [deployment documentation](DEPLOYMENT_VPS_DOKPLOY.md).

Quick deployment with Dokploy:
```bash
curl -sSL https://your-repo/QUICKSTART_DEPLOYMENT.sh | bash
```

## Documentation

- [Complete Documentation](README_DOCUMENTATION.md) - Full documentation package
- [Tech Stack Guide](autocad_automation_tech_stack.md) - Technical architecture details
- [Deployment Guide](DEPLOYMENT_VPS_DOKPLOY.md) - VPS deployment instructions
- [Starter Checklist](STARTER_CHECKLIST.md) - Implementation timeline

## Project Structure

```
AutoFlux/
├── frontend/          # Next.js application
├── backend/           # Express.js API server
├── worker/           # Job processing workers
├── prisma/           # Database schema and migrations
├── docs/             # Documentation files
├── docker-compose.yml
├── LICENSE           # AGPL-3.0 License
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.

See the [LICENSE](LICENSE) file for the full license text.

### What does AGPL-3.0 mean?

The AGPL-3.0 is a copyleft license that requires:
- Anyone who uses or modifies the software must make their source code available
- If you run a modified version on a server, you must provide the source code to users
- All modifications must be released under the same license

This ensures that improvements to the software remain open source and available to the community.

## Support

For questions, issues, or feature requests:
- Open an issue on [GitHub](https://github.com/GuillaumeBld/AutoFlux/issues)
- Check the [documentation](README_DOCUMENTATION.md) for detailed guides

## Roadmap

- [ ] Advanced DWG processing options
- [ ] Batch layer filtering
- [ ] Custom conversion templates
- [ ] API rate limiting and quotas
- [ ] Webhook notifications
- [ ] Multi-format export support

## Acknowledgments

- Built with modern web technologies
- Inspired by the need for accessible CAD automation tools
- Community-driven development

---

**AutoFlux** - Automating AutoCAD workflows, one batch at a time.

