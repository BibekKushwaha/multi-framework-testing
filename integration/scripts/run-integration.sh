docker-compose up -d
echo '🟡 - Waiting for database to be ready...'
sleep 10
echo '🟢 - Database is ready!'
npx prisma migrate dev --name init
npm run test
docker-compose down