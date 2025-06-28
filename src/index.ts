import 'reflect-metadata';
import AppDataSource from './data-source';
import app from './app';

const port = 8080;

const main = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Connected to postgres");

    app.listen(port, () => {
      console.log(`Now running on port ${port}`);
    });
  } catch (error) {
    console.error(error);
    throw new Error("Unable to connect to Postgres");
  }
};

main();