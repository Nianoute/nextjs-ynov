import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import websites from "@/public/websites.json";
import { Website, WebsiteProps } from "@/types/websites";
import Link from "next/link";
import { redirect } from "next/dist/server/api-utils";

interface WebsiteDetailProps {
  website: Website;
}

export async function getStaticPaths() {
  const paths = websites.map((site: Website) => ({
    params: { slug: site.slug },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }: any) {
  const website = websites.find((site: Website) => site.slug === params.slug);

  if (!website) {
    return {
      redirect: {
        destination: "/websites",
        permanent: false,
      },
    };
  }

  return {
    props: {
      website,
    },
    revalidate: 60,
  };
}

const WebsiteDetail: React.FC<WebsiteDetailProps> = ({ website }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="website-detail-container">
      <button>
        {" "}
        <Link href="/websites">← Retour</Link>
      </button>

      <div className="website-detail">
        <h1>{website.title}</h1>
        <p className="description">{website.description}</p>

        <div className="website-meta">
          <a
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="website-link"
          >
            Visiter le site →
          </a>
          {website.tags.length > 0 && (
            <div className="tags">
              {website.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="website-images">
          <h2>Galerie</h2>
          <div className="images-grid">
            {website.images.map((image, index) => (
              <div key={index} className="image-container">
                <Image
                  src={`/websites/${image}`}
                  alt={`${website.title} - Image ${index + 1}`}
                  width={600}
                  height={400}
                  objectFit="cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteDetail;
