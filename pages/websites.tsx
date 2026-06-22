import React from "react";
import Image from "next/image";
import Link from "next/link";
import websites from "@/public/websites.json";
import { Website, WebsiteProps } from "@/types/websites";

export async function getStaticProps() {
  return {
    props: {
      websites: websites as Website[],
    },
  };
}

const Websites: React.FC<WebsiteProps> = ({ websites }) => {
  return (
    <div className="websites-container">
      <h1>Nos réalisations</h1>
      <div className="websites-grid">
        {websites.map((site) => (
          <Link key={site.slug} href={`/website/${site.slug}`}>
            <div key={site.slug} className="website-card">
              <div className="website-image">
                <Image
                  src={`/websites/${site.thumbnail}`}
                  alt={site.title}
                  width={400}
                  height={300}
                  objectFit="cover"
                />
              </div>
              <div className="website-info">
                <h2>{site.title}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Websites;
