# Deployment Checklist

Use this checklist before deploying your Digital Store to production.

## Pre-Deployment

### Code Quality
- [ ] All console.log statements removed or commented out
- [ ] No sensitive data hardcoded (API keys, passwords, etc.)
- [ ] All TODOs and FIXMEs resolved
- [ ] Code follows consistent style guidelines
- [ ] No unused imports or variables
- [ ] ESLint shows no errors

### Testing
- [ ] All features tested locally
- [ ] Admin login/register works
- [ ] Product CRUD operations work
- [ ] File uploads work correctly
- [ ] WhatsApp integration works
- [ ] Search and filters work
- [ ] Dark mode works correctly
- [ ] Responsive design tested on mobile/tablet/desktop
- [ ] Forms validate correctly
- [ ] Error messages display properly
- [ ] Success notifications work

### Security
- [ ] Default admin password changed
- [ ] Strong JWT_SECRET set (minimum 32 characters)
- [ ] Environment variables not committed to Git
- [ ] .env files in .gitignore
- [ ] CORS configured for production domain
- [ ] Rate limiting considered (optional)
- [ ] Input validation on all forms
- [ ] SQL injection protection (Mongoose handles this)
- [ ] XSS protection in place

### Database
- [ ] MongoDB Atlas cluster created (or other hosting)
- [ ] Database user created with proper permissions
- [ ] IP whitelist configured (0.0.0.0/0 for all IPs or specific)
- [ ] Connection string tested
- [ ] Indexes created for search fields
- [ ] Backup strategy planned

### File Storage
- [ ] Cloudinary account verified
- [ ] Upload presets configured (optional)
- [ ] Folder structure set up
- [ ] Transformation settings configured (optional)
- [ ] Storage limits understood

---

## Backend Deployment

### Platform: Railway / Render / Heroku

#### Configuration
- [ ] Project created on platform
- [ ] Repository connected
- [ ] Node.js version specified in package.json
```json
"engines": {
  "node": ">=18.0.0"
}
```

#### Environment Variables
Set these in your hosting platform:

- [ ] `NODE_ENV=production`
- [ ] `PORT` (usually auto-set by platform)
- [ ] `MONGODB_URI` (MongoDB Atlas connection string)
- [ ] `JWT_SECRET` (strong random string)
- [ ] `CLOUDINARY_CLOUD_NAME`
- [ ] `CLOUDINARY_API_KEY`
- [ ] `CLOUDINARY_API_SECRET`

#### Build & Deploy
- [ ] Build command: `npm install`
- [ ] Start command: `node server/server.js`
- [ ] Health check endpoint: `GET /`
- [ ] Logs reviewed for errors
- [ ] API endpoints tested with curl/Postman

### Test Backend
```bash
# Test health endpoint
curl https://your-api.com/

# Test products endpoint
curl https://your-api.com/api/products

# Test login
curl -X POST https://your-api.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"your_password"}'
```

---

## Frontend Deployment

### Platform: Vercel / Netlify

#### Configuration
- [ ] Project created on platform
- [ ] Repository connected
- [ ] Root directory: `client`
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] Node.js version: 18.x or higher

#### Environment Variables
- [ ] `VITE_API_URL` = Your backend URL (e.g., `https://your-api.com/api`)

#### Redirects (for SPA)
Create `client/public/_redirects` (Netlify) or configure in vercel.json:

**Netlify** (`client/public/_redirects`):
```
/*    /index.html   200
```

**Vercel** (`client/vercel.json`):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

#### Build Settings
- [ ] Build logs reviewed
- [ ] No build warnings or errors
- [ ] Bundle size reasonable (< 1MB ideally)
- [ ] Source maps disabled in production (optional)

### Test Frontend
- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Products page displays products
- [ ] Product detail pages load
- [ ] Admin login works
- [ ] Admin dashboard accessible
- [ ] Theme toggle works
- [ ] Images load correctly
- [ ] All links work
- [ ] 404 page handled

---

## Domain & DNS

- [ ] Custom domain purchased (optional)
- [ ] DNS records configured
  - Frontend: A or CNAME record to hosting platform
  - Backend: A or CNAME record to API hosting
- [ ] SSL certificate issued (usually automatic)
- [ ] HTTPS enforced
- [ ] www redirect configured (if needed)

---

## Post-Deployment

### Initial Setup
- [ ] Create production admin account via API
- [ ] Login to admin panel
- [ ] Upload test product
- [ ] Test product display on frontend
- [ ] Test WhatsApp integration
- [ ] Update admin WhatsApp number in settings

### Documentation
- [ ] Update README with production URLs
- [ ] Document any deployment-specific notes
- [ ] Update API.md with production endpoints
- [ ] Share credentials securely with team

### Monitoring
- [ ] Set up error logging (optional: Sentry, LogRocket)
- [ ] Configure uptime monitoring (optional: UptimeRobot, Pingdom)
- [ ] Set up analytics (optional: Google Analytics, Plausible)
- [ ] Monitor Cloudinary usage
- [ ] Monitor MongoDB Atlas usage

### Performance
- [ ] Test page load speed (Google PageSpeed Insights)
- [ ] Optimize images if needed
- [ ] Enable compression (usually handled by platform)
- [ ] Configure CDN if needed (Cloudinary serves as CDN)

### Backups
- [ ] Database backup configured
- [ ] Cloudinary assets backed up (optional)
- [ ] Code repository up to date

---

## Maintenance Plan

### Regular Tasks
- [ ] Monitor error logs weekly
- [ ] Check database usage monthly
- [ ] Check Cloudinary storage monthly
- [ ] Update dependencies quarterly
- [ ] Security audit quarterly

### Updates
- [ ] Plan for feature updates
- [ ] Test updates in staging environment first
- [ ] Document breaking changes
- [ ] Notify users of major updates

---

## Emergency Contacts

Document these for your team:

- **Hosting Platform Support**: _____________
- **MongoDB Atlas Support**: atlas-support@mongodb.com
- **Cloudinary Support**: support@cloudinary.com
- **Domain Registrar**: _____________

---

## Rollback Plan

If deployment fails:

1. **Frontend Issues**:
   - Revert to previous deployment in Vercel/Netlify
   - Check environment variables
   - Review build logs

2. **Backend Issues**:
   - Rollback to previous version in Railway/Render
   - Check environment variables
   - Review server logs
   - Verify database connection

3. **Database Issues**:
   - Restore from backup
   - Check connection string
   - Verify user permissions

---

## Success Criteria

Deployment is successful when:

- [ ] All pages load without errors
- [ ] Admin can login and manage products
- [ ] Customers can browse and view products
- [ ] WhatsApp integration works
- [ ] File uploads work
- [ ] Images display correctly
- [ ] Search and filters work
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] No console errors
- [ ] API responds correctly
- [ ] Database operations work
- [ ] SSL certificate active

---

## Final Steps

- [ ] Announce launch to team/users
- [ ] Share admin credentials securely
- [ ] Add production URLs to GitHub README
- [ ] Mark deployment complete in project management tool
- [ ] Celebrate! 🎉

---

**Remember**: Always test in a staging environment before deploying to production!

For questions or issues during deployment, refer to [TROUBLESHOOTING.md](TROUBLESHOOTING.md) or contact bilalmr418@gmail.com.
